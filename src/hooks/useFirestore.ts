import { useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  setDoc,
} from 'firebase/firestore';
import { db } from '../firebase/config';

export function useCollection<T extends { id?: string }>(collectionName: string, orderField?: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = orderField
      ? query(collection(db, collectionName), orderBy(orderField))
      : collection(db, collectionName);

    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map(d => ({ id: d.id, ...d.data() } as T));
      setData(items);
      setLoading(false);
    });
    return unsub;
  }, [collectionName, orderField]);

  const add = async (item: Omit<T, 'id'>) => {
    await addDoc(collection(db, collectionName), item);
  };

  const update = async (id: string, item: Partial<T>) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await updateDoc(doc(db, collectionName, id), item as any);
  };

  const remove = async (id: string) => {
    await deleteDoc(doc(db, collectionName, id));
  };

  return { data, loading, add, update, remove };
}

export function useDocument<T>(collectionName: string, docId: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, collectionName, docId), (snap) => {
      if (snap.exists()) {
        setData({ id: snap.id, ...snap.data() } as T);
      } else {
        setData(null);
      }
      setLoading(false);
    });
    return unsub;
  }, [collectionName, docId]);

  const save = async (data: Partial<T>) => {
    await setDoc(doc(db, collectionName, docId), data, { merge: true });
  };

  return { data, loading, save };
}
