import Image from "next/image";
import Link from "next/link";

export default function FeatureShowcasePage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center py-12 px-12">
      
      {/* Navigation */}
      <nav className="w-full max-w-6xl flex justify-between items-center mb-16">
        <Link href="/" className="text-gray-500 hover:text-gray-900 font-medium">
          ← กลับหน้าหลัก
        </Link>
        <Link href="/get-start" className="px-12 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-sm">
          เริ่มใช้งาน
        </Link>
      </nav>

      <div className="max-w-8xl w-full flex flex-col gap-24">
        
        {/* Header */}
        <div className="text-center mb-10">
             <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                ฟีเจอร์เด็ด <span className="text-blue-600">Rekah-ai</span>
             </h1>
             <p className="text-xl text-gray-600">
                มาดูกันชัดๆ ว่าช่วยงานคุณได้ยังไงบ้าง
             </p>
        </div>

        {/* Feature 1: Chat to Task */}
        <section className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                    สั่งงานง่ายๆ
                </div>
                <h2 className="text-3xl font-bold text-gray-800">1. สั่งงานใน LINE ปุ๊บ เป็น Task ปั๊บ</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                    ไม่ต้องกดเข้าหลายแอป แค่พิมพ์สั่งน้องเรขาในกลุ่ม LINE ระบบจะสร้างการ์ดงานให้ทันที พร้อมแปะลิงก์ให้กดดูรายละเอียดได้เลย
                </p>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm text-gray-500">
                    <p>👇 ลองดูตัวอย่าง Flow การทำงาน</p>
                    <ol className="list-decimal list-inside mt-2 space-y-1">
                        <li>พิมพ์สั่ง "@REKAH-AI @Somchai ฝากซื้อท่อ PVC 5 เส้น พรุ่งนี้"</li>
                        <li>บอทรับทราบและสร้าง Task</li>
                        <li>คลิกลิงก์ที่บอทส่งให้ เพื่อดูสถานะงาน</li>
                    </ol>
                </div>
            </div>
            <div className="flex-1 w-full relative h-[500px] bg-gray-100 rounded-2xl overflow-hidden shadow-lg border border-gray-200 group hover:shadow-xl transition-all">
                 {/* Visual Placeholder */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-6 text-center z-0 opacity-0 group-hover:opacity-10 transition-opacity">
                     <span className="text-6xl mb-4">💬 ➡️ 📋</span>
                     <p>รูปภาพ: หน้าจอแชท LINE สั่งงาน -&gt; บอทตอบกลับพร้อมลิงก์ -&gt; หน้าจอเว็บแสดง Task</p>
                 </div>
                 
                 <Image 
                    src="/images/features/chat-flow.png" 
                    alt="Chat to Task Flow" 
                    fill 
                    className="object-contain p-4 relative z-10"
                 /> 
            </div>
        </section>

        {/* Feature 2: Smart Filing & Notes */}
        <section className="flex flex-col md:flex-row-reverse items-center gap-10">
            <div className="flex-1 space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
                    เก็บข้อมูล
                </div>
                 <h2 className="text-3xl font-bold text-gray-800">2. เก็บไฟล์และโน้ต อุ่นใจ ไม่หาย</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                    รูปหน้างาน เอกสารสัญญา หรือโน้ตสำคัญ สร้างและเก็บไว้ในระบบได้เลย แยกเป็นสัดส่วนตามกลุ่มงาน ค้นหาง่าย ไฟล์ไม่หมดอายุแน่นอน
                </p>
                 <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm text-gray-500">
                    <p>✅ สิ่งที่ทำได้</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>เก็บรูปภาพแยกตามโฟลเดอร์อัตโนมัติ</li>
                        <li>สร้างโน้ตช่วยจำ (Meeting Minutes)</li>
                        <li>แชร์ให้ทีมดูได้ทันที</li>
                    </ul>
                </div>
            </div>
             <div className="flex-1 w-full relative h-[500px] bg-gray-100 rounded-2xl overflow-hidden shadow-lg border border-gray-200 group hover:shadow-xl transition-all">
                 {/* Visual Placeholder */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-6 text-center z-0 opacity-0 group-hover:opacity-10 transition-opacity">
                     <span className="text-6xl mb-4">📂 📝</span>
                     <p>รูปภาพ: หน้าจอเก็บไฟล์/รูปภาพ และหน้าจอสร้าง Note</p>
                 </div>
                 
                 <Image 
                    src="/images/features/filing-note.png" 
                    alt="File and Note Features" 
                    fill 
                    className="object-contain p-4 relative z-10"
                 /> 
            </div>
        </section>

      </div>
    </main>
  );
}
