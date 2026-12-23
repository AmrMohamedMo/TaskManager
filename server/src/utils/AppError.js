/* 

دل ما كل Route يتعامل مع الأخطاء بطريقته، بنستخدم AppError لتوحيد شكل الأخطاء، وبعدها الـ Global Error Middleware يتولى التعامل معها وإرسال HTTP Response مناسب.

الخلاصة: AppError هي طريقة لتنظيم أخطاء التطبيق وإضافة معلومات مفيدة لها، مع الاحتفاظ بسلوك Error الأصلي في JavaScript.

*/

export class AppError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}
