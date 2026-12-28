/*
ليه بنستخدمها؟
لسببين أساسيين:
1. Security: منع إرسال بيانات حساسة للـ Client.
2. Consistency: توحيد شكل بيانات المستخدم في الـ API Responses.
بتستخدم فين؟
غالبًا داخل Controller بعد جلب المستخدم:
const user = await User.findById(userId);

res.json({
  user: toPublicUser(user),
});


الخلاصة: toPublicUser بتحوّل User Database Model إلى Public User Object جاهز للإرسال للـ Frontend.

ودي مش وظيفة خاصة بـ Mongoose أو Express؛ دي دالة عادية أنت بتكتبها لتنظيم البيانات.

بنحدد بالاسم إيه اللي يطلع للـ client، فمستحيل الـ hash يتسرب بالغلط لو حد غيّر الـ schema بعدين.
 */
export const toPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
});
