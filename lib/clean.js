// lib/clean.js

// برای آرایه‌ای از اسناد
export const clean = (docs = []) =>
    docs.map(({ _id, createdAt, updatedAt, __v, ...rest }) => rest);
  
  // برای یک سند تکی (مثل صفحه جزئیات فیلم یا مقاله)
  export const cleanOne = (doc) => {
    if (!doc) return null;
    const { _id, createdAt, updatedAt, __v, ...rest } = doc;
    return rest;
  };