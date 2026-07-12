import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  type DocumentData,
  type Firestore,
  type QueryDocumentSnapshot
} from "firebase/firestore";

export interface EntityWithId {
  id: string;
}

export interface Repository<T extends EntityWithId> {
  list(pageSize?: number): Promise<T[]>;
  get(id: string): Promise<T | null>;
  create(value: Omit<T, "id">): Promise<T>;
  update(id: string, value: Partial<Omit<T, "id">>): Promise<void>;
  remove(id: string): Promise<void>;
}

function mapDocument<T extends EntityWithId>(snapshot: QueryDocumentSnapshot<DocumentData>): T {
  return { id: snapshot.id, ...snapshot.data() } as T;
}

export function createFirestoreRepository<T extends EntityWithId>(
  db: Firestore,
  collectionName: string
): Repository<T> {
  const reference = collection(db, collectionName);

  return {
    async list(pageSize = 50) {
      const snapshot = await getDocs(query(reference, limit(pageSize)));
      return snapshot.docs.map((item) => mapDocument<T>(item));
    },
    async get(id) {
      const snapshot = await getDoc(doc(reference, id));
      return snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as T) : null;
    },
    async create(value) {
      const created = await addDoc(reference, { ...value, createdAt: serverTimestamp() });
      return { id: created.id, ...value } as T;
    },
    async update(id, value) {
      await setDoc(doc(reference, id), { ...value, updatedAt: serverTimestamp() }, { merge: true });
    },
    async remove(id) {
      await deleteDoc(doc(reference, id));
    }
  };
}
