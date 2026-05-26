**1. What does each HTTP method in your API mean — GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

*Your answer:*
็HTTP Method แต่ละตัวมีความหมายว่าอย่างไร
    1. GET
        ใช้สำหรับ “ดึงข้อมูล” จาก Server
    2. POST
        ใช้สำหรับ “สร้างข้อมูลใหม่”
    3. PUT / PATCH
        ทั้งสองตัวใช้สำหรับ “แก้ไขข้อมูล” แต่มีความต่างกัน
        - PUT
            ใช้แทนข้อมูลทั้งหมด
        - PATCH
            ใช้แก้เฉพาะบางส่วน
    4. DELETE
        ใช้สำหรับ “ลบข้อมูล”

ทำไมไม่ใช้ POST ทุกอย่าง?
    1. ทำให้ API ไม่มีมาตรฐาน
        - ถ้าทุก endpoint ใช้ POST จะอ่านยาก และ developer คนอื่นจะไม่เข้าใจทันทีว่า HTTP Method แต่ละเส้น กำลังทำอะไร
        - แต่ถ้าแยกใช้ HTTP Method แต่ละประเภท จะทำให้เข้าใจความหมายของแต่ละเส้นทางได้ทันทีว่าใช้ทำงานอะไร
        - เราใช้หลาย methods เพราะแต่ละ method มี “ความหมาย” ต่างกัน ทำให้ API เป็นมาตรฐาน อ่านง่าย ดูแลง่าย และรองรับการทำงานของระบบต่าง ๆ ได้ถูกต้อง

---

**2. What is `express.json()` and what would happen if you left it out?**

*Your answer:*

---

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

*Your answer:*

---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

*Your answer:*

---

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

*Your answer:*

---

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

*Your answer:*

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

*Your answer:*

---

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

*Your answer:*

---

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

*Your answer:*

---

**10. What was the hardest part of building this API and what did you do to get past it?**

*Your answer:*