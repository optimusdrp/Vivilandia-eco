import {
  AlbumStickerDefinition,
  BookReadingProgress,
  ChildLocalPersistenceState,
} from '@/types/interactive-engine';

const DB_NAME = 'vivilandia_child_db';
const DB_VERSION = 1;
const STORE_NAME = 'child_progress_store';
const LOCAL_STORAGE_PREFIX = 'vivilandia_child_progress_v1:';

/**
 * Catálogo Oficial do Álbum de Figurinhas e Sementes Raras da Vivilândia
 * Conquistadas ao explorar livros interativos, escolhas ramificadas e mini-jogos.
 */
export const VIVILANDIA_STICKER_ALBUM_CATALOG: AlbumStickerDefinition[] = [
  // CATEGORIA 1: SEMENTES & HORTALIÇAS
  {
    id: 'sticker-semente-soli',
    code: '#01',
    title: 'Semente Dourada de Girassol (Soli)',
    subtitle: 'Guardiã da Energia Solar e da Germinação',
    scientificSecret:
      'Dentro de cada semente de girassol dorme uma plantinha inteira esperando água fresca e calor para despertar!',
    spokenCuriosity:
      'Dentro da Sementinha Soli mora um bebê girassol inteirinho esperando gotinhas de água para acordar!',
    category: 'SEMENTE_MAGICA',
    herbariumCategory: 'SEMENTES_HORTALICAS',
    rarity: 'LENDARIA_DOURADA',
    iconName: 'seed',
    unlockConditionLabel:
      'Toque na Sementinha Soli na Página 1 do livro "O Mistério da Sementinha Dourada"',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: O Mistério da Sementinha Dourada (Pág. 1)',
    bonusSeeds: 10,
  },
  {
    id: 'sticker-colheita-seletiva',
    code: '#02',
    title: 'Cenoura Crocante Subterrânea',
    subtitle: 'Raiz Doce Rica em Vitamina A',
    scientificSecret:
      'A cenoura cresce escondidinha embaixo da terra fofinha e deixa nossos olhos super atentos e saudáveis!',
    spokenCuriosity:
      'A cenoura é uma raiz crocante que cresce embaixo da terra e deixa os nossos olhinhos brilhando de saúde!',
    category: 'COLHEITA_VIVA',
    herbariumCategory: 'SEMENTES_HORTALICAS',
    rarity: 'RARA',
    iconName: 'carrot',
    unlockConditionLabel:
      'Conclua a Fase 2 (Colher e Compostar) no Mini-Jogo "Plantar, Colher e Cozinhar"',
    unlockSourceType: 'GAME',
    unlockSourceTitle: 'Mini-Jogo: Plantar, Colher e Cozinhar (Fase 2)',
    bonusSeeds: 20,
  },
  {
    id: 'sticker-tomatinho-rubi',
    code: '#03',
    title: 'Tomatinho-Cereja Rubi da Horta',
    subtitle: 'Fruto Vermelho Amigo do Coração',
    scientificSecret:
      'O pigmento vermelho do tomate chama-se licopeno e protege o nosso coração enquanto brincamos!',
    spokenCuriosity:
      'O tomatinho-cereja fica vermelhinho tomando sol no pé e guarda vitaminas que deixam nosso coração forte!',
    category: 'COLHEITA_VIVA',
    herbariumCategory: 'SEMENTES_HORTALICAS',
    rarity: 'COMUM',
    iconName: 'tomato',
    unlockConditionLabel:
      'Toque no Tomate Vermelho na Página 1 do livro "A Panela Colorida da Horta"',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: A Panela Colorida da Horta (Pág. 1)',
    bonusSeeds: 15,
  },

  // CATEGORIA 2: INSETOS AMIGOS DA HORTA
  {
    id: 'sticker-minhoca-nina',
    code: '#04',
    title: 'Minhoca Engenheira Nina',
    subtitle: 'Arquiteta dos Túneis Subterrâneos e do Húmus',
    scientificSecret:
      'As minhocas cavam túneis que deixam a terra respirar e produzem húmus cheio de nutrientes para a horta!',
    spokenCuriosity:
      'A minhoca faz túneis que deixam a terra respirar e transforma folhas secas em adubo fofinho!',
    category: 'GUARDIAO_DO_SOLO',
    herbariumCategory: 'INSETOS_AMIGOS',
    rarity: 'RARA',
    iconName: 'worm',
    unlockConditionLabel:
      'Descubra a Minhoca Nina embaixo da terra na Página 3 do livro "O Mistério da Sementinha Dourada"',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: O Mistério da Sementinha Dourada (Pág. 3)',
    bonusSeeds: 15,
  },
  {
    id: 'sticker-abelha-polinizadora',
    code: '#05',
    title: 'Abelha Polinizadora Zizi',
    subtitle: 'Mensageira das Flores do Pomar',
    scientificSecret:
      'As abelhas levam o pólen de flor em flor, ajudando a formar frutos doces como morangos e tomates!',
    spokenCuriosity:
      'Zzzzz! A abelhinha Zizi passeia de flor em flor levando o pólen mágico para nascerem frutas docinhas!',
    category: 'COLHEITA_VIVA',
    herbariumCategory: 'INSETOS_AMIGOS',
    rarity: 'RARA',
    iconName: 'bee',
    unlockConditionLabel:
      'Toque na Abelha Polinizadora na Página 5 do livro "O Mistério da Sementinha Dourada"',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: O Mistério da Sementinha Dourada (Pág. 5)',
    bonusSeeds: 15,
  },
  {
    id: 'sticker-joaninha-guardia',
    code: '#06',
    title: 'Joaninha Pintadinha Guardiã',
    subtitle: 'Protetora Natural das Folhinhas Verdes',
    scientificSecret:
      'As joaninhas são defensoras ecológicas da horta: elas protegem as hortaliças sem precisar de veneno!',
    spokenCuriosity:
      'A joaninha de pintinhas pretas faz cócegas nas folhas e protege toda a nossa horta com muito carinho!',
    category: 'GUARDIAO_DO_SOLO',
    herbariumCategory: 'INSETOS_AMIGOS',
    rarity: 'LENDARIA_DOURADA',
    iconName: 'compost',
    unlockConditionLabel:
      'Desbloqueie no Pacote do Herbário ou no Jogo "Detetives da Composteira"',
    unlockSourceType: 'GAME',
    unlockSourceTitle: 'Jogo: Detetives da Composteira / Pacote do Herbário',
    bonusSeeds: 20,
  },

  // CATEGORIA 3: ÁRVORES & FLORES
  {
    id: 'sticker-semeador-mirim',
    code: '#07',
    title: 'Girassol Gigante do Sol',
    subtitle: 'A Flor que Acompanha a Luz do Dia',
    scientificSecret:
      'Os girassóis jovens giram o rostinho acompanhando o Sol do amanhecer até o entardecer!',
    spokenCuriosity:
      'O girassol abre suas pétalas amarelas bem grandonas e gira olhando para o Sol o dia inteiro!',
    category: 'SEMENTE_MAGICA',
    herbariumCategory: 'ARVORES_FLORES',
    rarity: 'COMUM',
    iconName: 'sun',
    unlockConditionLabel:
      'Conclua a Fase 1 (Plantar) no Mini-Jogo "Plantar, Colher e Cozinhar"',
    unlockSourceType: 'GAME',
    unlockSourceTitle: 'Mini-Jogo: Plantar, Colher e Cozinhar (Fase 1)',
    bonusSeeds: 15,
  },
  {
    id: 'sticker-gota-cristalina',
    code: '#08',
    title: 'Flor do Orvalho & Chuva Amiga',
    subtitle: 'Escolha Ecológica da Hidratação Pura',
    scientificSecret:
      'As flores e árvores absorvem água limpa pelas raízes e refrescam o ar de todo o jardim!',
    spokenCuriosity:
      'Quando a chuvinha cai suave no jardim, as árvores e flores bebem água fresca pela raiz e perfumam o ar!',
    category: 'SEMENTE_MAGICA',
    herbariumCategory: 'ARVORES_FLORES',
    rarity: 'COMUM',
    iconName: 'watering_can',
    unlockConditionLabel:
      'Escolha o Regador com Água Fresca no desafio da Terra Seca (Página 2)',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: O Mistério da Sementinha Dourada (Pág. 2)',
    bonusSeeds: 10,
  },
  {
    id: 'sticker-mestre-composteira',
    code: '#09',
    title: 'Árvore da Vida & Composteira',
    subtitle: 'Transformadora de Folhas Secas em Nutrição',
    scientificSecret:
      'As folhas que caem das árvores alimentam o solo vivo e voltam como vitaminas para novas flores!',
    spokenCuriosity:
      'Na natureza nada se perde! As folhas secas que caem das árvores viram adubo cheio de vida para o jardim!',
    category: 'GUARDIAO_DO_SOLO',
    herbariumCategory: 'ARVORES_FLORES',
    rarity: 'RARA',
    iconName: 'compost',
    unlockConditionLabel:
      'Escolha a Composteira Viva na decisão ramificada da Página 4 do livro',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: O Mistério da Sementinha Dourada (Pág. 4)',
    bonusSeeds: 15,
  },

  // CATEGORIA 4: PRATOS COLORIDOS
  {
    id: 'sticker-chef-arco-iris',
    code: '#10',
    title: 'Prato Arco-Íris da Dra. Vivi',
    subtitle: 'Conquista da Fase 3 e Final da Cozinha Experimental',
    scientificSecret:
      'Um prato colorido com verde, laranja e vermelho reúne vitaminas que protegem os olhos, o coração e a energia de brincar!',
    spokenCuriosity:
      'Uau! Quando juntamos verde, laranja e vermelho no prato, ganhamos superenergia natural para brincar e crescer!',
    category: 'CHEF_COLORIDO',
    herbariumCategory: 'PRATOS_COLORIDOS',
    rarity: 'LENDARIA_DOURADA',
    iconName: 'chef_hat',
    unlockConditionLabel:
      'Conclua a Fase 3 (Cozinhar) do Mini-Jogo ou descubra o Final do Livro Interativo',
    unlockSourceType: 'GAME',
    unlockSourceTitle: 'Mini-Jogo: Plantar, Colher e Cozinhar (Fase 3)',
    bonusSeeds: 25,
  },
  {
    id: 'sticker-sopa-dourada-colheita',
    code: '#11',
    title: 'Panela Perfumada da Colheita',
    subtitle: 'Receita em Família com Ervas Frescas',
    scientificSecret:
      'Cozinhar em família estimula o olfato e o paladar, ajudando a criança a experimentar novos alimentos saudáveis!',
    spokenCuriosity:
      'Sentir o cheirinho gostoso da comida feita com o que plantamos na horta deixa tudo muito mais saboroso!',
    category: 'CHEF_COLORIDO',
    herbariumCategory: 'PRATOS_COLORIDOS',
    rarity: 'RARA',
    iconName: 'chef_hat',
    unlockConditionLabel:
      'Conclua o livro "A Panela Colorida da Horta" ou abra um Pacote do Herbário',
    unlockSourceType: 'BOOK',
    unlockSourceTitle: 'Livro: A Panela Colorida da Horta (Final)',
    bonusSeeds: 20,
  },
];

export function createEmptyBookProgress(
  bookId: string,
  initialNodeId: string
): BookReadingProgress {
  return {
    bookId,
    currentNodeId: initialNodeId,
    currentPageNumber: 1,
    visitedNodeIds: [initialNodeId],
    visitedHotspotIds: [],
    discoveredChoiceIds: [],
    discoveredEndingIds: [],
    miniGameCompleted: false,
    completedCount: 0,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function createDefaultChildPersistence(
  childId: string
): ChildLocalPersistenceState {
  const now = new Date().toISOString();
  return {
    childId,
    bookProgress: {},
    earnedStickers: {
      'sticker-semente-soli': {
        stickerId: 'sticker-semente-soli',
        unlockedAt: now,
        sourceLabel: 'Livro: O Mistério da Sementinha Dourada (Pág. 1)',
      },
      'sticker-minhoca-nina': {
        stickerId: 'sticker-minhoca-nina',
        unlockedAt: now,
        sourceLabel: 'Livro: O Mistério da Sementinha Dourada (Pág. 3)',
      },
      'sticker-semeador-mirim': {
        stickerId: 'sticker-semeador-mirim',
        unlockedAt: now,
        sourceLabel: 'Mini-Jogo: Plantar, Colher e Cozinhar (Fase 1)',
      },
    },
    miniGames: {},
    totalGoldenSeedsEarnedLocally: 40,
    updatedAt: now,
  };
}

/**
 * Leitura síncrona e tipada do LocalStorage (garante hidratação imediata)
 */
export function loadChildPersistenceFromLocalStorage(
  childId: string
): ChildLocalPersistenceState {
  if (typeof window === 'undefined') {
    return createDefaultChildPersistence(childId);
  }
  try {
    const raw = window.localStorage.getItem(`${LOCAL_STORAGE_PREFIX}${childId}`);
    if (!raw) {
      return createDefaultChildPersistence(childId);
    }
    const parsed = JSON.parse(raw) as Partial<ChildLocalPersistenceState>;
    return {
      childId,
      bookProgress: parsed.bookProgress || {},
      earnedStickers: parsed.earnedStickers || {},
      miniGames: parsed.miniGames || {},
      totalGoldenSeedsEarnedLocally: parsed.totalGoldenSeedsEarnedLocally || 0,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return createDefaultChildPersistence(childId);
  }
}

/**
 * Gravação síncrona no LocalStorage tipado
 */
export function saveChildPersistenceToLocalStorage(
  state: ChildLocalPersistenceState
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${LOCAL_STORAGE_PREFIX}${state.childId}`,
      JSON.stringify(state)
    );
  } catch {
    // Fallback silencioso caso quota do navegador esteja cheia
  }
}

/**
 * Abertura do banco IndexedDB nativo para persistência assíncrona estruturada
 */
function openChildIndexedDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'childId' });
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });
}

/**
 * Leitura assíncrona do IndexedDB (com fallback automático para LocalStorage)
 */
export async function loadChildPersistenceFromIndexedDB(
  childId: string
): Promise<ChildLocalPersistenceState> {
  const localState = loadChildPersistenceFromLocalStorage(childId);
  const db = await openChildIndexedDB();
  if (!db) {
    return localState;
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(childId);

      req.onsuccess = () => {
        const result = req.result as ChildLocalPersistenceState | undefined;
        if (result && result.childId === childId) {
          // Sincroniza o cache do LocalStorage caso o IndexedDB tenha dados mais recentes
          saveChildPersistenceToLocalStorage(result);
          resolve(result);
        } else {
          // Se ainda não estava no IndexedDB, salva o estado inicial lá também
          void saveChildPersistenceDual(localState);
          resolve(localState);
        }
      };

      req.onerror = () => {
        resolve(localState);
      };
    } catch {
      resolve(localState);
    }
  });
}

/**
 * Persistência Dual: grava simultaneamente no LocalStorage tipado e no IndexedDB
 */
export async function saveChildPersistenceDual(
  state: ChildLocalPersistenceState
): Promise<void> {
  const stamped: ChildLocalPersistenceState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };

  saveChildPersistenceToLocalStorage(stamped);

  const db = await openChildIndexedDB();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(stamped);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

/**
 * Limpa a persistência local de um perfil infantil específico (IndexedDB + LocalStorage)
 */
export async function clearChildPersistenceDual(
  childId: string
): Promise<ChildLocalPersistenceState> {
  const fresh = createDefaultChildPersistence(childId);
  saveChildPersistenceToLocalStorage(fresh);

  const db = await openChildIndexedDB();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(fresh);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  return fresh;
}
