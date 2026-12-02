const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const now = Date.now();
let counter = 100;
const nextId = (p = 'x') => p + (++counter);

const users = [
  { id: 'u1', username: 'padilha22', name: 'Padilha', password: 'PADILHA44',
    avatar: 'https://i.pravatar.cc/300?img=12',
    bio: 'Criador do Backbook',
    followers: ['u2', 'u3', 'u4'], following: ['u2', 'u3', 'u4', 'u5'] },
  { id: 'u2', username: 'ana.dev', name: 'Ana Souza', password: null,
    avatar: 'https://i.pravatar.cc/300?img=45', bio: 'Front-end',
    followers: ['u1', 'u3'], following: ['u1', 'u3', 'u4'] },
  { id: 'u3', username: 'lucas.ph', name: 'Lucas Pereira', password: null,
    avatar: 'https://i.pravatar.cc/300?img=33', bio: 'Fotografia',
    followers: ['u1', 'u2'], following: ['u1', 'u2'] },
  { id: 'u4', username: 'marina.arts', name: 'Marina Lima', password: null,
    avatar: 'https://i.pravatar.cc/300?img=47', bio: 'Ilustradora',
    followers: ['u1'], following: ['u1', 'u2'] },
  { id: 'u5', username: 'dev.julia', name: 'Júlia Costa', password: null,
    avatar: 'https://i.pravatar.cc/300?img=20', bio: 'Back-end',
    followers: [], following: ['u1'] }
];

const posts = [
  { id: 'p1', userId: 'u2', image: 'https://picsum.photos/seed/bb-a/900/900',
    caption: 'Novo layout finalizado!', likes: ['u1', 'u3'], savedBy: [],
    comments: [{ id: 'c1', userId: 'u3', text: 'Ficou incrível!', createdAt: now - 2 * HOUR }],
    createdAt: now - 3 * HOUR },
  { id: 'p2', userId: 'u3', image: 'https://picsum.photos/seed/bb-b/900/900',
    caption: 'Luz da manhã', likes: ['u1', 'u2', 'u4'], savedBy: ['u1'],
    comments: [{ id: 'c2', userId: 'u2', text: 'Que foto!', createdAt: now - 4 * HOUR }],
    createdAt: now - 5 * HOUR },
  { id: 'p3', userId: 'u1', image: 'https://picsum.photos/seed/bb-c/900/900',
    caption: 'Primeiro post aqui no Backbook', likes: ['u2', 'u3', 'u4', 'u5'], savedBy: [],
    comments: [
      { id: 'c3', userId: 'u4', text: 'Bem-vindo!', createdAt: now - 6 * HOUR },
      { id: 'c4', userId: 'u2', text: 'Top', createdAt: now - 5 * HOUR }
    ],
    createdAt: now - 7 * HOUR },
  { id: 'p4', userId: 'u4', image: 'https://picsum.photos/seed/bb-d/900/900',
    caption: 'Estudos de cor', likes: ['u1', 'u2'], savedBy: ['u1'],
    comments: [], createdAt: now - 9 * HOUR },
  { id: 'p5', userId: 'u5', image: 'https://picsum.photos/seed/bb-e/900/900',
    caption: 'Refatorando APIs', likes: ['u2'], savedBy: [],
    comments: [], createdAt: now - 12 * HOUR },
  { id: 'p6', userId: 'u2', image: 'https://picsum.photos/seed/bb-f/900/900',
    caption: 'Setup novo', likes: ['u1', 'u3', 'u5'], savedBy: [],
    comments: [], createdAt: now - 1 * DAY },
  { id: 'p7', userId: 'u3', image: 'https://picsum.photos/seed/bb-g/900/900',
    caption: 'Fim de semana', likes: ['u1', 'u4'], savedBy: ['u1'],
    comments: [], createdAt: now - 2 * DAY },
  { id: 'p8', userId: 'u1', image: 'https://picsum.photos/seed/bb-h/900/900',
    caption: 'Café e código', likes: ['u3', 'u4'], savedBy: [],
    comments: [], createdAt: now - 3 * DAY }
];

module.exports = { users, posts, nextId };