// メンバー管理画面。npm run admin で起動する。
// このパソコンの中からしか開けない（127.0.0.1 だけで待ち受ける）。
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { PublishError, getChanges, publish } from './publish.mjs';

const PORT = 4322;
const PAGE = new URL('./index.html', import.meta.url);
const DATA = new URL('../src/data/members.json', import.meta.url);
const HOSTS = [`localhost:${PORT}`, `127.0.0.1:${PORT}`];

const CATEGORIES = ['faculty', 'D', 'M2', 'M1', 'B4'];
const FIELDS = ['medical', 'image-painting', 'compound', 'robot'];

/** 画面に日本語で出すエラー。focus は直してほしい入力欄の名前。 */
class InputError extends Error {
  constructor(message, focus) {
    super(message);
    this.focus = focus;
  }
}

async function load() {
  const text = (await readFile(DATA, 'utf8')).replace(/^\uFEFF/, '');
  let members;
  try {
    members = JSON.parse(text);
  } catch {
    throw new InputError('members.json の書き方が壊れていて読み込めません。VS Code で確認してください。');
  }
  const unknown = members.find((m) => !CATEGORIES.includes(m.category));
  if (unknown) throw new InputError(`members.json に知らない区分があります：${unknown.category}`);
  return members;
}

// 1人1行で保存する（GitHub で変更が見やすい）
function format(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  const items = Object.entries(value)
    .filter(([, v]) => v !== undefined)
    .map(([key, v]) => `${JSON.stringify(key)}: ${format(v)}`);
  return `{ ${items.join(', ')} }`;
}

async function save(members) {
  const lines = members.map((m) => `  ${format(m)}`);
  await writeFile(DATA, `[\n${lines.join(',\n')}\n]\n`, 'utf8');
}

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

function localized(ja, en, label, focus) {
  if (!ja && en) throw new InputError(`${label}は、日本語も入力してください。`, focus);
  if (!ja) return undefined;
  return en ? { ja, en } : { ja };
}

/** フォームの内容を確認して、保存する形に変える */
function toMember(id, body) {
  const nameJa = clean(body.nameJa);
  if (!nameJa) throw new InputError('名前（日本語）を入力してください。', 'nameJa');
  if (!CATEGORIES.includes(body.category)) {
    throw new InputError('区分を選んでください。', 'category');
  }
  const isFaculty = body.category === 'faculty';
  const field = FIELDS.includes(body.field) ? body.field : undefined;
  if (!isFaculty && !field) throw new InputError('研究分野を選んでください。', 'field');

  const orderText = String(body.order ?? '').trim();
  const order = orderText === '' ? null : Number(orderText);
  if (order !== null && (!Number.isInteger(order) || order < 1)) {
    throw new InputError('表示順は1以上の整数で入力してください。', 'order');
  }

  const member = {
    id,
    name: localized(nameJa, clean(body.nameEn), '名前', 'nameJa'),
    category: body.category,
    role: isFaculty
      ? localized(clean(body.roleJa), clean(body.roleEn), '役職', 'roleJa')
      : undefined,
    field,
    research: localized(clean(body.researchJa), clean(body.researchEn), '研究内容', 'researchJa'),
    status: body.status === 'graduated' ? 'graduated' : 'active',
    order: order ?? 1,
  };
  return { member, order };
}

/** member を指定の順番に入れ、区分ごとに 1, 2, 3… と番号を振り直す */
function arrange(rest, member, order) {
  const result = [];
  for (const category of CATEGORIES) {
    const same = rest.filter((m) => m.category === category);
    const active = same.filter((m) => m.status === 'active').sort((a, b) => a.order - b.order);
    const graduated = same.filter((m) => m.status !== 'active');
    if (member && member.category === category) {
      if (member.status === 'active') {
        const position = order === null ? active.length : Math.min(order - 1, active.length);
        active.splice(position, 0, member);
      } else {
        graduated.push(member);
      }
    }
    active.forEach((m, i) => {
      m.order = i + 1;
    });
    result.push(...active, ...graduated);
  }
  return result;
}

async function readBody(req) {
  req.setEncoding('utf8');
  let text = '';
  for await (const chunk of req) text += chunk;
  return JSON.parse(text);
}

async function handleApi(req, path) {
  const members = await load();

  // 公開
  if (req.method === 'GET' && path === '/api/changes') {
    return { changes: await getChanges(members) };
  }
  if (req.method === 'POST' && path === '/api/publish') {
    await publish(load);
    return { members: await load() };
  }

  // 一覧・追加
  if (req.method === 'GET' && path === '/api/members') return { members };

  if (req.method === 'POST' && path === '/api/members') {
    const id = `m-${randomUUID().slice(0, 8)}`;
    const { member, order } = toMember(id, await readBody(req));
    const next = arrange(members, member, order);
    await save(next);
    return { members: next, id };
  }

  // 修正・削除
  const id = decodeURIComponent(path.replace('/api/members/', ''));
  if (!members.some((m) => m.id === id)) {
    throw new InputError('この人のデータが見つかりません。ページを再読み込みしてください。');
  }
  const rest = members.filter((m) => m.id !== id);

  if (req.method === 'PUT') {
    const { member, order } = toMember(id, await readBody(req));
    const next = arrange(rest, member, order);
    await save(next);
    return { members: next, id };
  }
  if (req.method === 'DELETE') {
    const next = arrange(rest, null, null);
    await save(next);
    return { members: next };
  }
  throw new InputError('対応していない操作です。');
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

const server = createServer(async (req, res) => {
  try {
    // ほかのサイトから勝手に操作されるのを防ぐ
    const origin = req.headers.origin;
    const allowedOrigin = HOSTS.some((host) => origin === `http://${host}`);
    if (!HOSTS.includes(req.headers.host) || (req.method !== 'GET' && !allowedOrigin)) {
      return sendJson(res, 403, { error: 'この操作は許可されていません。' });
    }

    const path = new URL(req.url, `http://localhost:${PORT}`).pathname;
    if (path === '/') {
      const html = await readFile(PAGE);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    }
    if (path.startsWith('/api/')) {
      return sendJson(res, 200, await handleApi(req, path));
    }
    return sendJson(res, 404, { error: 'ページが見つかりません。' });
  } catch (error) {
    if (error instanceof InputError || error instanceof PublishError) {
      return sendJson(res, 400, { error: error.message, focus: error.focus });
    }
    console.error(error);
    return sendJson(res, 500, { error: `保存や読み込みに失敗しました：${error.message}` });
  }
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error('管理画面はすでに起動しています。別のターミナルを確認してください。');
  } else {
    console.error(error);
  }
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`メンバー管理画面: http://localhost:${PORT}/`);
  console.log('終了するときは Ctrl + C');
});