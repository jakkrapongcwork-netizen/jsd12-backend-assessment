## Submission Links

**Loom Video (must be set to public — anyone with the link):**
[paste your Loom video URL here]
https://www.loom.com/share/22585644569a4318a341c29effdbe9f1
---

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
express.json() คืออะไร ?
- express.json() คือ middleware ที่มีอยู่ใน Express.js ใช้สำหรับแปลงข้อมูล JSON ที่ client ส่งมาใน request body ให้กลายเป็น JavaScript object เพื่อให้เราใช้งานผ่าน req.body ได้

express.json() ทำงานยังไง?
- เวลาที่ client ส่ง request มา ข้อมูลใน body จะเข้ามาในรูปแบบ raw data หรือ text
- express.json() จะ:
    - อ่านข้อมูลที่ส่งมา
    - parse JSON
    - แปลงเป็น JavaScript object
    - เก็บไว้ใน req.body

ถ้าไม่ใส่ express.json() จะเกิดอะไรขึ้น?
- Express จะไม่สามารถอ่าน JSON body ได้อัตโนมัติ
- เพราะ Express ยังไม่ได้แปลงข้อมูล JSON ที่ส่งเข้ามา
- ส่งผลให้ API ที่ใช้ POST, PUT, หรือ PATCH อ่านข้อมูลจาก client ไม่ได้

ดังนั้น express.json() คือ middleware สำคัญมากสำหรับการสร้าง REST API ใน Express ครับ
---

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

*Your answer:*
- ใน Express.js ค่า req.body, req.params, และ req.query ใช้รับข้อมูลจาก client เหมือนกัน แต่ “มาจากคนละส่วน” ของ HTTP request

1. req.body
    ใช้รับข้อมูลที่ส่งมาใน “request body”
    มักใช้กับ:
        - POST
        - PUT
        - PATCH
ตัวอย่าง
ใน API นี้ ใช้ตอน “เพิ่มสินค้าใหม่” หรือ “แก้ไขสินค้า”

app.post("/products", (req, res) => {
  const newProduct = {
    id: String(lastId + 1),
    quantity: 1,
    ...req.body,
  };
});

2. req.params
    - ใช้รับค่าจาก URL parameter
    - มักใช้ระบุ resource หรือ id
ตัวอย่าง
ใน API นี้ ใช้รับ id ของสินค้า

app.get("/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
});

3. req.query
    - ใช้รับค่าจาก query string หลัง ?
    ใช้เมื่อ:
        - filter ข้อมูล
        - search
        - pagination
        - sorting
ตัวอย่าง
แม้ใน API นี้ยังไม่ได้ใช้จริง แต่สามารถทำได้แบบนี้:

app.get("/products", (req, res) => {
  const category = req.query.category;
});

---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

*Your answer:*
HTTP Status Codes คือรหัสที่ server ใช้บอกผลลัพธ์ของ request

ตัวอย่างที่ใช้บ่อยใน API:

Code	                    ใช้เมื่อ
200 OK	                    ดึง/แก้ไขข้อมูลสำเร็จ
201 Created	                สร้างข้อมูลใหม่สำเร็จ
400 Bad Request	            ข้อมูลจาก client ไม่ถูกต้อง
404 Not Found	            หา resource ไม่เจอ

การเลือก status code ให้ถูกช่วยให้ API เป็นมาตรฐาน อ่านง่าย และทำงานร่วมกับ frontend ได้ดีครับ
---

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

*Your answer:*
- Middleware คือฟังก์ชันที่ทำงาน “ระหว่าง” ตอนที่ request ถูกส่งมาจาก client และก่อนที่จะไปถึง route handler จริง ๆ
- หน้าที่ของ middleware คือการตรวจสอบ แก้ไข หรือจัดการ request/response ก่อนส่งต่อไปยังส่วนถัดไปของโปรแกรม
- middleware เปรียบเหมือน “ด่านกลาง” ที่ request ต้องผ่านก่อนถึง endpoint

ตัวอย่างจากโค้ดนี้

app.use(express.json());

นี่คือ middleware ของ Express

หน้าที่ของ คือ:
- อ่านข้อมูล JSON ที่ส่งมาจาก client
- แปลง JSON ให้กลายเป็น JavaScript object
- เก็บไว้ใน req.body
---

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

*Your answer:*
- ใน Express.js ลำดับของ middleware สำคัญมาก เพราะ Express จะทำงาน “จากบนลงล่าง” ตามลำดับที่เขียนไว้ใน code
    หมายความว่า:
        - middleware ตัวแรกทำงานก่อน
        - แล้วค่อยไปตัวถัดไป
        - จนถึง route handler

ทำไมลำดับถึงสำคัญ?
- เพราะ middleware หลายตัว “เตรียมข้อมูล” ให้ตัวถัดไปใช้งาน
    ถ้าเรียงผิด:
        - request อาจอ่านข้อมูลไม่ได้
        - authentication อาจพัง
        - error handler อาจไม่ทำงาน
        - route อาจไม่ถูกเรียก

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

*Your answer:*
เมื่อมีการส่ง POST request มาที่ endpoint /products จะเกิดขั้นตอนบน server ตามลำดับดังนี้

1. Client ส่ง Request มาที่ Server
2. Express รับ Request เข้ามา
3. Middleware express.json() ทำงาน
4. Route /products ที่เป็น POST ถูกเรียก
5. Server หา ID ล่าสุด
6. Server สร้าง Product ใหม่
7. เพิ่มข้อมูลลงใน Array products
8. Server ส่ง Response กลับไป
---

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

*Your answer:*
CRUD คือแนวคิดพื้นฐานในการจัดการข้อมูลในระบบ โดยย่อมาจาก:

C = Create → สร้างข้อมูล
R = Read → อ่านข้อมูล
U = Update → แก้ไขข้อมูล
D = Delete → ลบข้อมูล

ใน REST API แต่ละ operation จะจับคู่กับ HTTP Method และ Route ที่แตกต่างกัน

CRUD ใน API นี้
| CRUD Operation | ความหมาย             | HTTP Method | Route           | ใช้ทำอะไร           
| -------------- | -------------------  | ----------- | --------------- | ------------------ 
| Create         | สร้างข้อมูลใหม่          | `POST`      | `/products`     | เพิ่มสินค้าใหม่       
| Read           | อ่านข้อมูล              | `GET`       | `/products`     | ดึงสินค้าทั้งหมด   
| Read           | อ่านข้อมูลชิ้นเดียว        | `GET`       | `/products/:id` | ดึงสินค้าตาม id    
| Update         | แก้ไขข้อมูล             | `PUT`       | `/products/:id` | อัปเดตข้อมูลสินค้า 
| Delete         | ลบข้อมูล               | `DELETE`    | `/products/:id` | ลบสินค้า           

1. Create → POST /products

app.post("/products", (req, res) => {});

2. Read → GET /products

app.get("/products", (req, res) => {});

3. Read (Single Item) → GET /products/:id

app.get("/products/:id", (req, res) => {});

4. Update → PUT /products/:id

app.put("/products/:id", (req, res) => {});

5. Delete → DELETE /products/:id

app.delete("/products/:id", (req, res) => {});

---

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

*Your answer:*
เมื่อเกิดข้อผิดพลาด เช่น ไม่มี product ตาม id ที่ส่งมา API นี้จะตอบกลับด้วย: 404 Not Found
---

**10. What was the hardest part of building this API and what did you do to get past it?**

*Your answer:*
ส่วนที่ยากที่สุดของการสร้าง API นี้น่าจะเป็นการจัดการข้อมูล product ตาม id และทำให้แต่ละ endpoint ทำงานถูกต้องเมื่อเกิดกรณี error ต่าง ๆ เช่น:
    - หา product ไม่เจอ
    - update ข้อมูลผิดตัว
    - delete item ที่ไม่มีอยู่จริง

สิ่งที่ช่วยให้ผ่านปัญหาเหล่านี้ได้คือ:

- ทดลองส่ง request เพื่อทดสอบว่า โค้ดทำงานได้หรือไม่
- อ่าน error message จาก terminal
- แยกตรวจสอบทีละ endpoint ว่าทำงานถูกต้องหรือไม่

สุดท้ายจึงเข้าใจ flow ของ Express มากขึ้น ทั้งเรื่อง routing, middleware และการจัดการ response/error ของ API