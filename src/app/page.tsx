import Link from "next/link";
import SlideCard from "./components/SlideCard";
import Image from "next/image";

const features = [
  {
    title: "รูป / เอกสารในกลุ่มไม่หาย 100%",
    description: "เคยไหม? จะหารูปตัวอย่างงานแต่ไฟล์หมดอายุ ระบบเราเก็บแยกโฟลเดอร์ให้อัตโนมัติ ย้อนดูได้ตลอดชาติ",
    imageSrc: "/images/smart-filing.png", 
  },
  // {
  //   title: "AI ลงบัญชีให้อัตโนมัติ",
  //   description: "แค่ถ่ายรูปบิล/สลิป ส่งเข้าไลน์ AI ช่วยอ่านและลงตารางบัญชีให้ทันที ไม่ต้องมานั่งกรอกเอง",
  //   imageSrc: "/images/ai-accountant.png",
  // },
  {
    title: "จดงานง่ายไม่ต้องออกจาก line แค่ Mention บอท",
    description: "พิมพ์ @REKHA-AI ตามด้วยคำสั่ง บอทจะสร้างการ์ดงาน (Task) บนกระดาน Kanban ให้ทันที ไม่ตกหล่น",
    imageSrc: "/images/chat-to-task.png",
  },
  {
    title: "ผู้บริหารรู้ทุกเรื่อง (Boss View)",
    description: "หน้าจอพิเศษสำหรับเจ้าของธุรกิจ ดูภาพรวมทุกโปรเจกต์ได้ในหน้าเดียว",
    imageSrc: "/images/god-view.png",
  },
  {
      title: "เชื่อมต่อกับ Google Calendar และ สร้าง Google Meet อัตโนมัติ! (Comming Soon)",
      description: "เชื่อมต่อกับ Google Calendar และ สร้าง Google Meet อัตโนมัติ! (Comming Soon)",
      imageSrc: "/images/google-calendar.png",
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <section className="w-full px-6 py-12 md:py-20 lg:py-24 flex flex-col items-center text-center max-w-5xl mx-auto">
        <div className="relative w-32 h-32 mb-6 md:w-100 md:h-60">
             <Image
                src="/rekha-logo.png"
                alt="Koohoo Logo"
                fill
                className="object-contain"
                priority
             />
        </div>
        <div className="mb-6 inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 font-medium text-sm">
            สำหรับ SME, ร้านค้าออนไลน์ และทีมงานยุคใหม่
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
          เปลี่ยนความวุ่นวายในไลน์
          <span className="text-blue-600 block mt-2">ให้เป็นระบบบริษัทมืออาชีพ</span>
        </h1>
        <p className="max-w-2xl text-lg text-gray-600 mb-10 leading-relaxed">
          Rekah-ai ตัวช่วยจัดการงานที่สวมทับบน LINE ของคุณ <br className="hidden md:block" />
          ไม่ต้องย้ายแอป ไม่ต้องเรียนรู้ใหม่ เปลี่ยน "แชท" ให้เป็น "งานที่สำเร็จ"
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
             <Link
            href="/get-start"
            className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            เริ่มใช้งานฟรี
          </Link>
          <Link
            href="/document"
            className="px-8 py-3 rounded-full bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors border border-gray-200"
          >
            ดูวิธีการใช้งาน
          </Link>
        </div>
      </section>

      {/* Selling Point Highlight */}
      <section className="w-full px-6 py-16 bg-blue-900 text-white">
          <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  "งานเดินด้วยแชท... แต่ธุรกิจพังเพราะแชท"
              </h2>
              <p className="text-xl md:text-2xl font-light opacity-90 mb-12">
                  เราไม่ได้ให้คุณเลิกใช้ LINE แต่เราทำให้ LINE ของคุณทรงพลังขึ้น
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div className="p-6 bg-blue-800 rounded-2xl">
                      <div className="text-4xl mb-4">📂</div>
                      <h3 className="text-xl font-bold mb-2">ไฟล์ไม่หมดอายุ</h3>
                      <p className="text-blue-100">เก็บรูป/เอกสาร แยกตามหมวดหมู่</p>
                  </div>
                  <div className="p-6 bg-blue-800 rounded-2xl">
                      <div className="text-4xl mb-4">🤖</div>
                      <h3 className="text-xl font-bold mb-2">AI ผู้ช่วยส่วนตัว</h3>
                      <p className="text-blue-100">ช่วยจำ ช่วยเตือน ช่วยสรุปงาน</p>
                  </div>
                  <div className="p-6 bg-blue-800 rounded-2xl">
                      <div className="text-4xl mb-4">👁️</div>
                      <h3 className="text-xl font-bold mb-2">Boss View</h3>
                      <p className="text-blue-100">ดูภาพรวมหลายโปรเจกต์พร้อมกัน</p>
                  </div>
              </div>
          </div>
      </section>

      <section className="w-full px-6 py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-12">
                 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">ฟีเจอร์ที่ออกแบบมาเพื่อคนทำงาน</h2>
                 <p className="text-gray-600 text-lg">จัดการง่าย ไม่ซับซ้อน</p>
             </div>
             
             {/* Carousel Container */}
             <div className="flex overflow-x-auto pb-12 gap-6 snap-x snap-mandatory scrollbar-hide px-4 md:px-0">
                {features.map((feature, index) => (
                    <div key={index} className="snap-center shrink-0 h-auto">
                        <SlideCard 
                            title={feature.title} 
                            description={feature.description} 
                            imageSrc={feature.imageSrc} 
                        />
                    </div>
                ))}
             </div>
             
             {/* CTA Bottom */}
             <div className="mt-8 text-center">
                <Link href="/document" className="inline-flex items-center text-blue-600 font-semibold hover:underline">
                    ดูฟีเจอร์ทั้งหมด <span className="ml-2">→</span>
                </Link>
             </div>
          </div>
      </section>

      
    </main>
  );
}

