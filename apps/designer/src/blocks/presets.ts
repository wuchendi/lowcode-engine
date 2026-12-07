import type { BlockCode, PresetBlock } from '@cdlab996/lowcode-plugin-project'
import type { IPublicTypeNodeSchema } from '@cdlab996/lowcode-types'
import type { Runtime } from '../runtime'
import type { Kit, Locale } from './kit'
import { createKit, expression, node, quote, when } from './kit'

/** A block: its nodes and code, under the name of the insertion. */
type Description = (
  kit: Kit,
  name: string,
) => { schema: IPublicTypeNodeSchema; code: BlockCode }

const PAGE_SIZE = 5
const ROOT = { padding: '16px' }
const COLUMN = { display: 'flex', flexDirection: 'column', gap: '16px' }
const ROW = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '8px',
}

/** Objects as an array literal, one per line. */
const rowsCode = (rows: object[]) =>
  `[\n${rows.map((row) => `    ${JSON.stringify(row)},\n`).join('')}  ]`

const searchForm: Description = (kit, name) => {
  const { t, own, read } = kit
  const all = quote(t('全部', 'All'))
  const condition = (label: string, path: string) =>
    node('span', {}, [
      `${label}${t('：', ': ')}`,
      expression(`${read(path)} || ${all}`),
    ])
  return {
    schema: kit.box(ROOT, [
      kit.card(t('查询表单', 'Search form'), [
        kit.form(
          [
            kit.field(
              t('名称', 'Name'),
              kit.input({
                path: 'keyword',
                placeholder: t('请输入名称', 'Enter a name'),
              }),
            ),
            kit.field(
              t('编号', 'Code'),
              kit.input({
                path: 'number',
                placeholder: t('请输入编号', 'Enter a code'),
              }),
            ),
            kit.field(
              t('状态', 'Status'),
              kit.select(
                {
                  path: 'status',
                  placeholder: t('请选择状态', 'Select a status'),
                },
                [t('启用', 'Enabled'), t('停用', 'Disabled')],
                '180px',
              ),
            ),
            kit.actions([
              kit.button(t('查询', 'Search'), kit.call('Search'), {
                primary: true,
              }),
              kit.button(t('重置', 'Reset'), kit.call('Reset')),
            ]),
          ],
          true,
        ),
        when(
          read('searched'),
          kit.box(
            { ...ROW, gap: '16px', marginTop: '16px', color: '#8c8c8c' },
            [
              node('span', { children: t('查询条件', 'Searched for') }),
              condition(t('名称', 'Name'), 'query.keyword'),
              condition(t('编号', 'Code'), 'query.number'),
              condition(t('状态', 'Status'), 'query.status'),
            ],
          ),
        ),
      ]),
    ]),
    code: kit.code(
      `{
  keyword: '',
  number: '',
  status: '',
  searched: false,
  query: { keyword: '', number: '', status: '' },
}`,
      [
        `function ${name}Search() {
  const { keyword, number, status } = ${own};
  ${name}Update({
    searched: true,
    query: { keyword: keyword.trim(), number: number.trim(), status },
  });
}`,
        `function ${name}Reset() {
  ${name}Update({
    keyword: '',
    number: '',
    status: '',
    searched: false,
    query: { keyword: '', number: '', status: '' },
  });
}`,
      ],
    ),
  }
}

const crudTable: Description = (kit, name) => {
  const { t, own, read, call } = kit
  const roles = [t('管理员', 'Admin'), t('编辑', 'Editor'), t('访客', 'Viewer')]
  const people: [zh: string, en: string][] = [
    ['张伟', 'Alice'],
    ['王芳', 'Bruno'],
    ['李娜', 'Chloe'],
    ['刘洋', 'David'],
    ['陈静', 'Elena'],
    ['杨帆', 'Frank'],
    ['赵磊', 'Grace'],
    ['黄敏', 'Henry'],
    ['周涛', 'Irene'],
    ['吴倩', 'James'],
    ['徐亮', 'Karen'],
    ['孙悦', 'Louis'],
  ]
  const rows = people.map(([zh, en], i) => ({
    id: i + 1,
    name: t(zh, en),
    email: `${en.toLowerCase()}@example.com`,
    role: roles[i % roles.length],
  }))
  const labels = {
    name: t('姓名', 'Name'),
    email: t('邮箱', 'Email'),
    role: t('角色', 'Role'),
  }
  const error = (field: string, text: string) => ({
    invalid: `${read('submitted')} && ${call('Invalid', quote(field))}`,
    text,
  })
  return {
    schema: kit.box(ROOT, [
      kit.card(t('用户管理', 'Users'), [
        kit.box(COLUMN, [
          kit.box({ ...ROW, justifyContent: 'space-between' }, [
            kit.box(ROW, [
              kit.box({ width: '200px' }, [
                kit.input({
                  path: 'keyword',
                  placeholder: t('按姓名搜索', 'Search by name'),
                }),
              ]),
              kit.button(t('搜索', 'Search'), call('Search')),
              kit.button(t('重置', 'Reset'), call('Reset')),
            ]),
            kit.button(t('新增', 'Add'), call('Add'), { primary: true }),
          ]),
          kit.table(
            kit.value('Rows', '[]'),
            [
              { title: labels.name, field: 'name' },
              { title: labels.email, field: 'email' },
              { title: labels.role, field: 'role' },
            ],
            {
              title: t('操作', 'Actions'),
              width: '160px',
              nodes: (row) => [
                kit.rowButton(t('编辑', 'Edit'), call('Edit', row)),
                kit.rowButton(
                  t('删除', 'Delete'),
                  call('Remove', `${row}.id`),
                  {
                    title: t('确定删除这条数据吗？', 'Delete this row?'),
                    ok: t('确定', 'OK'),
                    cancel: t('取消', 'Cancel'),
                  },
                ),
              ],
            },
          ),
          kit.pagination('page', PAGE_SIZE, kit.value('Found', '0', '.length')),
        ]),
      ]),
      kit.dialog(
        'open',
        t('用户信息', 'User'),
        [
          kit.form([
            kit.field(
              labels.name,
              kit.input({
                path: 'form.name',
                placeholder: t('请输入姓名', 'Enter a name'),
              }),
              error('name', t('请输入姓名', 'Enter a name')),
            ),
            kit.field(
              labels.email,
              kit.input({
                path: 'form.email',
                placeholder: t('请输入邮箱', 'Enter an email'),
              }),
              error('email', t('请输入正确的邮箱', 'Enter a valid email')),
            ),
            kit.field(
              labels.role,
              kit.select(
                {
                  path: 'form.role',
                  placeholder: t('请选择角色', 'Select a role'),
                },
                roles,
                '100%',
              ),
              error('role', t('请选择角色', 'Select a role')),
            ),
          ]),
        ],
        {
          ok: t('保存', 'Save'),
          cancel: t('取消', 'Cancel'),
          onOk: call('Save'),
        },
      ),
    ]),
    code: kit.code(
      `{
  keyword: '',
  query: '',
  page: 1,
  open: false,
  submitted: false,
  form: { id: 0, name: '', email: '', role: '' },
  rows: ${rowsCode(rows)},
}`,
      [
        `function ${name}Found() {
  const query = ${own}.query.toLowerCase();
  return ${own}.rows.filter((row) => row.name.toLowerCase().includes(query));
}`,
        `function ${name}Rows() {
  const rows = ${name}Found();
  const last = Math.max(1, Math.ceil(rows.length / ${PAGE_SIZE}));
  const page = Math.min(${own}.page, last);
  return rows.slice((page - 1) * ${PAGE_SIZE}, page * ${PAGE_SIZE});
}`,
        `function ${name}Search() {
  ${name}Update({ query: ${own}.keyword.trim(), page: 1 });
}`,
        `function ${name}Reset() {
  ${name}Update({ keyword: '', query: '', page: 1 });
}`,
        `function ${name}Add() {
  ${name}Update({
    open: true,
    submitted: false,
    form: { id: 0, name: '', email: '', role: '' },
  });
}`,
        `function ${name}Edit(row) {
  ${name}Update({ open: true, submitted: false, form: { ...row } });
}`,
        `function ${name}Invalid(field) {
  const value = String(${own}.form[field] || '').trim();
  return field === 'email' ? !/^\\S+@\\S+\\.\\S+$/.test(value) : !value;
}`,
        `function ${name}Save() {
  const { form, rows } = ${own};
  if (['name', 'email', 'role'].some((field) => ${name}Invalid(field))) {
    ${name}Update({ submitted: true });
  } else if (form.id) {
    ${name}Update({
      open: false,
      rows: rows.map((row) => (row.id === form.id ? { ...form } : row)),
    });
  } else {
    const id = Math.max(0, ...rows.map((row) => row.id)) + 1;
    ${name}Update({
      open: false,
      keyword: '',
      query: '',
      page: 1,
      rows: [{ ...form, id }, ...rows],
    });
  }
}`,
        `function ${name}Remove(id) {
  ${name}Update({ rows: ${own}.rows.filter((row) => row.id !== id) });
}`,
      ],
    ),
  }
}

const detailPage: Description = (kit, name) => {
  const { t, read, call } = kit
  const items = [
    {
      id: 1,
      product: t('无线键盘', 'Wireless keyboard'),
      count: 1,
      price: '299.00',
    },
    {
      id: 2,
      product: t('显示器支架', 'Monitor arm'),
      count: 2,
      price: '399.00',
    },
    {
      id: 3,
      product: t('扩展坞', 'Docking station'),
      count: 1,
      price: '599.00',
    },
  ]
  return {
    schema: kit.box({ ...ROOT, ...COLUMN }, [
      kit.box({ ...ROW, justifyContent: 'space-between' }, [
        kit.box(ROW, [
          kit.heading(t('订单 NO.20260001', 'Order NO.20260001')),
          when(
            `!${read('shipped')}`,
            kit.tag('warning', t('待发货', 'To ship')),
          ),
          when(read('shipped'), kit.tag('success', t('已发货', 'Shipped'))),
        ]),
        kit.button(t('确认发货', 'Ship order'), call('Ship'), {
          primary: true,
          disabled: `!!${read('shipped')}`,
        }),
      ]),
      when(
        read('shipped'),
        kit.alert('success', t('订单已发货', 'The order has been shipped')),
      ),
      kit.card(t('基本信息', 'Details'), [
        kit.descriptions([
          [t('客户', 'Customer'), t('张伟', 'Alice')],
          [t('邮箱', 'Email'), 'alice@example.com'],
          [t('下单时间', 'Ordered at'), '2026-01-08 10:30'],
          [t('支付方式', 'Payment'), t('在线支付', 'Online')],
          [
            t('收货地址', 'Address'),
            t('示例市示例路 1 号', '1 Example Street'),
          ],
          [t('订单金额', 'Total'), '1696.00'],
        ]),
      ]),
      kit.card(t('商品清单', 'Items'), [
        kit.table(read('items'), [
          { title: t('商品', 'Product'), field: 'product' },
          { title: t('数量', 'Quantity'), field: 'count' },
          { title: t('单价', 'Price'), field: 'price' },
        ]),
      ]),
    ]),
    code: kit.code(
      `{
  shipped: false,
  items: ${rowsCode(items)},
}`,
      [
        `function ${name}Ship() {
  ${name}Update({ shipped: true });
}`,
      ],
    ),
  }
}

const loginForm: Description = (kit, name) => {
  const { t, own, read, call } = kit
  const error = (path: string, text: string) => ({
    invalid: `${read('submitted')} && !${read(path)}`,
    text,
  })
  const username = {
    path: 'username',
    placeholder: t('请输入用户名', 'Enter your username'),
  }
  const password = {
    path: 'password',
    placeholder: t('请输入密码', 'Enter your password'),
  }
  const submit = kit.button(t('登录', 'Log in'), call('Submit'), {
    primary: true,
    loading: `!!${read('loading')}`,
  })
  return {
    schema: kit.box({ ...ROOT, display: 'flex', justifyContent: 'center' }, [
      kit.card(
        '',
        [
          kit.heading(t('欢迎登录', 'Welcome'), {
            margin: '0 0 24px',
            textAlign: 'center',
          }),
          when(
            `!${read('done')}`,
            kit.form([
              kit.field(
                t('用户名', 'Username'),
                kit.input(username),
                error(username.path, username.placeholder),
              ),
              kit.field(
                t('密码', 'Password'),
                kit.input(password, true),
                error(password.path, password.placeholder),
              ),
              kit.box({ marginBottom: '16px' }, [
                kit.checkbox('remember', t('记住我', 'Remember me')),
              ]),
              {
                ...submit,
                props: { ...submit.props, style: { width: '100%' } },
              } as IPublicTypeNodeSchema,
            ]),
          ),
          when(
            read('done'),
            kit.box(COLUMN, [
              kit.alert(
                'success',
                expression(
                  `${quote(t('登录成功，欢迎回来：', 'Logged in, welcome back: '))} + ${read('username')}`,
                ),
              ),
              kit.button(t('退出登录', 'Log out'), call('Logout')),
            ]),
          ),
        ],
        { width: '100%', maxWidth: '400px' },
      ),
    ]),
    code: kit.code(
      `{
  username: '',
  password: '',
  remember: true,
  submitted: false,
  loading: false,
  done: false,
}`,
      [
        `function ${name}Submit() {
  const { username, password } = ${own};
  if (!username || !password) {
    ${name}Update({ submitted: true });
    return;
  }
  ${name}Update({ loading: true });
  // Request the server here
  setTimeout(() => {
    ${name}Update({
      loading: false,
      submitted: false,
      password: '',
      done: true,
    });
  }, 1000);
}`,
        `function ${name}Logout() {
  const { username, remember } = ${own};
  ${name}Update({ done: false, username: remember ? username : '' });
}`,
      ],
    ),
  }
}

const resultPage: Description = (kit, name) => {
  const { t, read, call } = kit
  return {
    schema: kit.box({ ...ROOT, ...COLUMN }, [
      kit.result(
        t('提交成功', 'Submitted'),
        t(
          '申请已提交，预计 1 个工作日内完成审核。',
          'Your request was submitted and will be reviewed within one working day.',
        ),
        [
          kit.button(t('查看详情', 'View details'), call('Show', "'details'"), {
            primary: true,
          }),
          kit.button(t('撤回申请', 'Withdraw'), call('Show', "'withdrawn'")),
        ],
      ),
      when(
        `${read('shown')} === 'details'`,
        kit.card(t('申请详情', 'Request details'), [
          kit.descriptions([
            [t('申请编号', 'Request'), 'NO.20260001'],
            [t('申请人', 'Applicant'), t('张伟', 'Alice')],
          ]),
        ]),
      ),
      when(
        `${read('shown')} === 'withdrawn'`,
        kit.alert('info', t('申请已撤回', 'The request has been withdrawn')),
      ),
    ]),
    code: kit.code(`{\n  shown: '',\n}`, [
      `function ${name}Show(shown) {
  ${name}Update({ shown });
}`,
    ]),
  }
}

const PRESETS: {
  id: string
  title: PresetBlock['title']
  description: Description
}[] = [
  {
    id: 'searchForm',
    title: { 'zh-CN': '查询表单', 'en-US': 'Search form' },
    description: searchForm,
  },
  {
    id: 'crudTable',
    title: { 'zh-CN': '增删改查表格', 'en-US': 'CRUD table' },
    description: crudTable,
  },
  {
    id: 'detailPage',
    title: { 'zh-CN': '详情页', 'en-US': 'Detail page' },
    description: detailPage,
  },
  {
    id: 'loginForm',
    title: { 'zh-CN': '登录表单', 'en-US': 'Login form' },
    description: loginForm,
  },
  {
    id: 'resultPage',
    title: { 'zh-CN': '结果页', 'en-US': 'Result page' },
    description: resultPage,
  },
]

/** The component libraries of the presets. */
export const PRESET_LIBRARIES: Record<Runtime, string> = {
  react: 'Ant Design',
  vue2: 'Element UI',
  vue3: 'Element Plus',
}

/** The preset blocks of a runtime, inserted with texts in `locale()`. */
export const presetBlocks = (
  runtime: Runtime,
  locale: () => Locale,
): PresetBlock[] =>
  PRESETS.map(({ id, title, description }) => ({
    id,
    title,
    name: id,
    build: (name) => description(createKit(runtime, name, locale()), name),
  }))
