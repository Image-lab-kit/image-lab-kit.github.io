// 「公開」ボタンの処理。変更の一覧を作り、members.json だけを GitHub の master に送る。
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA_PATH = 'src/data/members.json';

const CATEGORIES = { faculty: '教員', D: 'D', M2: 'M2', M1: 'M1', B4: 'B4' };
const FIELDS = {
  medical: '医療',
  'image-painting': 'イメージペインティング',
  compound: '化合物',
  robot: 'ロボット（左官）',
};

/** 画面に日本語で出すエラー */
export class PublishError extends Error {}

async function git(...args) {
  const { stdout } = await run('git', args, {
    cwd: ROOT,
    timeout: 120_000,
    env: { ...process.env, LC_ALL: 'C', GIT_TERMINAL_PROMPT: '0' },
  });
  return stdout.trim();
}

// ---- 変更の一覧 ----

const ITEMS = [
  ['名前', (m) => m.name.ja],
  ['名前（英語）', (m) => m.name.en],
  ['区分', (m) => CATEGORIES[m.category]],
  ['役職', (m) => m.role?.ja],
  ['役職（英語）', (m) => m.role?.en],
  ['研究分野', (m) => FIELDS[m.field]],
  ['研究内容', (m) => m.research?.ja],
  ['研究内容（英語）', (m) => m.research?.en],
  ['在籍状態', (m) => (m.status === 'graduated' ? '卒業' : '在籍')],
];

function summary(m) {
  const detail = [CATEGORIES[m.category], FIELDS[m.field]].filter(Boolean).join('・');
  return { name: m.name.ja, text: `${m.name.ja}（${detail}）` };
}

/** 区分の中の並び順。両方のデータにいる人だけを比べる。 */
function sequence(list, other, category) {
  const inCategory = (m) => m.category === category && m.status === 'active';
  const ids = new Set(other.filter(inCategory).map((m) => m.id));
  return list
    .filter((m) => inCategory(m) && ids.has(m.id))
    .sort((a, b) => a.order - b.order)
    .map((m) => m.id)
    .join();
}

function compare(before, after) {
  const added = after.filter((m) => !before.some((b) => b.id === m.id)).map(summary);
  const removed = before.filter((m) => !after.some((a) => a.id === m.id)).map(summary);
  const edited = [];
  for (const now of after) {
    const old = before.find((b) => b.id === now.id);
    if (!old) continue;
    const details = ITEMS.filter(([, get]) => get(old) !== get(now)).map(
      ([label, get]) => `${label}「${get(old) ?? '空欄'}」→「${get(now) ?? '空欄'}」`,
    );
    if (details.length > 0) {
      edited.push({ name: now.name.ja, text: `${now.name.ja}：${details.join('、')}` });
    }
  }
  const reordered = Object.keys(CATEGORIES)
    .filter((c) => sequence(before, after, c) !== sequence(after, before, c))
    .map((c) => ({ name: CATEGORIES[c], text: `${CATEGORIES[c]} の並び順` }));
  const count = added.length + edited.length + removed.length + reordered.length;
  return { added, edited, removed, reordered, count };
}

/** まだ公開していない変更。master に members.json がない間は null。 */
export async function getChanges(members) {
  let before;
  try {
    const base = await git('merge-base', 'HEAD', 'origin/master');
    before = JSON.parse(await git('show', `${base}:${DATA_PATH}`));
  } catch {
    return null;
  }
  return compare(before, members);
}

// ---- 公開 ----

function commitMessage(changes) {
  const part = (label, list) =>
    list.length > 0 ? [`${label} ${list.map((item) => item.name).join('・')}`] : [];
  const parts = [
    ...part('追加', changes.added),
    ...part('修正', changes.edited),
    ...part('削除', changes.removed),
    ...part('並び順', changes.reordered),
  ];
  return `メンバー更新：${parts.join('、')}`;
}

async function mergeLatest(base) {
  try {
    await git('merge', '--no-edit', 'origin/master');
  } catch (error) {
    if (!String(error.stdout).includes('CONFLICT')) throw error;
    // ぶつかったときは、公開を押す前の状態に戻す（保存した内容は残る）
    await git('merge', '--abort');
    await git('reset', '--soft', base);
    await git('restore', '--staged', '--', DATA_PATH);
    throw new PublishError(
      '他の人の編集とぶつかったため、公開を止めました。自分の変更内容をメモしてから、ターミナルで「git restore src/data/members.json」「git pull」の順に打ち、もう一度入力してください（1つ目のコマンドで、保存した変更は消えます）。',
    );
  }
}

function explain(error) {
  if (error.code === 'ENOENT') return 'git が見つかりません。Git がインストールされているか確認してください。';
  if (error.killed) return '時間がかかりすぎたため止めました。ネットの接続と、GitHub のログイン画面が出ていないかを確認してください。';
  const text = `${error.stderr ?? ''}${error.stdout ?? ''}`;
  const rules = [
    [/protected branch|GH006|GH013|rule violations/i, 'master が保護されているため送れません。GitHub の設定で、管理者を例外にしてもらってください。'],
    [/error: 403|permission.*denied|repository not found/i, 'リポジトリに書き込む権限がありません。Image-lab-kit の管理者に権限を頼んでください。'],
    [/authentication failed|could not read username/i, 'GitHub にログインできていません。ターミナルで「git fetch」を打ってログインしてから、もう一度試してください。'],
    [/could not resolve host|failed to connect|timed out|unable to access/i, 'GitHub につながりません。ネットの接続を確認してください。'],
    [/non-fast-forward|fetch first/i, '同時に他の人が更新しました。もう一度「公開」を押してください。'],
    [/tell me who you are/i, 'git に名前とメールアドレスが設定されていません。git config で user.name と user.email を設定してください。'],
    [/would be overwritten|local changes/i, '作業途中の他のファイルが、最新版の取り込みを妨げています。先にそのファイルをコミットしてください。'],
  ];
  const rule = rules.find(([pattern]) => pattern.test(text));
  return rule ? rule[1] : `公開に失敗しました：${text.trim() || error.message}`;
}

let running = false;

/** load は members.json を読み込む関数（server.mjs から渡す） */
export async function publish(load) {
  if (running) throw new PublishError('公開の処理中です。少し待ってください。');
  running = true;
  try {
    const branch = await git('branch', '--show-current');
    if (branch !== 'master') {
      throw new PublishError(
        `今のブランチは「${branch}」です。公開は master でだけできます。ターミナルで「git switch master」を打ってください。`,
      );
    }

    await git('fetch', 'origin', 'master');
    const base = await git('merge-base', 'HEAD', 'origin/master');

    // まだ送っていない別の作業が、一緒に公開されるのを防ぐ
    const files = (await git('diff', '--name-only', base, 'HEAD')).split('\n').filter(Boolean);
    const others = files.filter((file) => file !== DATA_PATH);
    if (others.length > 0) {
      throw new PublishError(
        `メンバー以外の変更が master にコミットされたまま、まだ送られていません：${others.join('、')}。先にそちらを整理してください。`,
      );
    }

    const changes = await getChanges(await load());
    if (!changes || changes.count === 0) throw new PublishError('公開する変更はありません。');

    if (await git('status', '--porcelain', '--', DATA_PATH)) {
      await git('commit', '-m', commitMessage(changes), '--only', '--', DATA_PATH);
    }
    await mergeLatest(base);
    await load(); // 取り込んだあとのデータが壊れていないか確認
    await git('push', 'origin', 'HEAD:master');
  } catch (error) {
    if (error.stderr === undefined && error.code !== 'ENOENT') throw error;
    throw new PublishError(explain(error));
  } finally {
    running = false;
  }
}
