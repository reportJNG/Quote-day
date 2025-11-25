'use client';
import { useState, useEffect } from 'react';
import styles from './Center.module.css';
import { FiRotateCcw } from 'react-icons/fi';
import { qqloader } from '../routes/queots';

export default function Center() {
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true);

  const getq = async () => {
    try {
      setLoading(true);
      const data = await qqloader();
      setAnswer(data.quote);
    } catch (err) {
      console.log('API :', err);
      setAnswer('Failed to fetch quote.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getq();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.tit}><h2>Quote Of Day :</h2></div>
        <div className={styles.bythis}>
          <h3>{loading ? 'Loading...' : answer}</h3>
        </div>
      </div>
      <div className={styles.btn}>
        <button className={styles.clickable} onClick={getq}>
          <FiRotateCcw />
        </button>
      </div>
    </div>
  );
}
