export type JobStatus = "pending" | "in_progress" | "installing" | "completed";

export interface Plant {
  id: string;
  customerName: string;
  address: string;
  province: string;
  capacityKw: number;
  panelCount: number;
  inverterModel: string;
  scheduledDate: string; // ISO yyyy-mm-dd
  scheduledTime: string;
  status: JobStatus;
  priority: "normal" | "urgent";
  contactName: string;
  contactPhone: string;
  lat: number;
  lng: number;
  jobCode: string;
  notes?: string;
  documents: { id: string; name: string; type: "blueprint" | "site_photo" | "permit"; thumbnail: string }[];
}

export const TECHNICIAN = {
  name: "สมชาย วิศวกุล",
  lineDisplayName: "Somchai V.",
  lineId: "U1234abcd",
  avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=somchai&backgroundColor=1d4ed8",
};

const today = new Date();
const iso = (offsetDays: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

export const PLANTS: Plant[] = [
  {
    id: "P-2401",
    jobCode: "JOB-2401",
    customerName: "บจก. ไทยอินเตอร์ฟูดส์",
    address: "199 ถ.พหลโยธิน แขวงจตุจักร",
    province: "กรุงเทพมหานคร",
    capacityKw: 125.4,
    panelCount: 228,
    inverterModel: "Huawei SUN2000-100KTL",
    scheduledDate: iso(0),
    scheduledTime: "09:00 - 17:00",
    status: "in_progress",
    priority: "urgent",
    contactName: "คุณวิทยา ผจก.โรงงาน",
    contactPhone: "081-234-5678",
    lat: 13.8295,
    lng: 100.5601,
    documents: [
      { id: "d1", name: "Single Line Diagram.pdf", type: "blueprint", thumbnail: "📐" },
      { id: "d2", name: "Roof Layout.dwg", type: "blueprint", thumbnail: "🗺️" },
      { id: "d3", name: "Site Survey 12 Mar.jpg", type: "site_photo", thumbnail: "📷" },
    ],
    notes: "ระวังสายไฟแรงสูงด้านทิศตะวันออก ใช้ทางขึ้นหลังคาฝั่งโกดัง B",
  },
  {
    id: "P-2402",
    jobCode: "JOB-2402",
    customerName: "คุณพิมพ์ใจ ศรีสุวรรณ",
    address: "45/12 หมู่บ้านเดอะแกรนด์ บางนา",
    province: "สมุทรปราการ",
    capacityKw: 10.2,
    panelCount: 18,
    inverterModel: "SMA Sunny Boy 10.0",
    scheduledDate: iso(0),
    scheduledTime: "13:00 - 16:00",
    status: "pending",
    priority: "normal",
    contactName: "คุณพิมพ์ใจ",
    contactPhone: "089-555-1234",
    lat: 13.6679,
    lng: 100.6014,
    documents: [
      { id: "d4", name: "House Blueprint.pdf", type: "blueprint", thumbnail: "📐" },
      { id: "d5", name: "Permit MEA.pdf", type: "permit", thumbnail: "📄" },
    ],
  },
  {
    id: "P-2403",
    jobCode: "JOB-2403",
    customerName: "โรงเรียนวัดบางกระทึก",
    address: "88 ถ.เพชรเกษม",
    province: "นครปฐม",
    capacityKw: 45.0,
    panelCount: 82,
    inverterModel: "Growatt MAX 50KTL3",
    scheduledDate: iso(2),
    scheduledTime: "08:30 - 17:00",
    status: "pending",
    priority: "normal",
    contactName: "ผอ.สมศักดิ์",
    contactPhone: "034-987-654",
    lat: 13.7946,
    lng: 100.2885,
    documents: [
      { id: "d6", name: "Roof Plan.pdf", type: "blueprint", thumbnail: "📐" },
      { id: "d7", name: "Site Photo Front.jpg", type: "site_photo", thumbnail: "📷" },
    ],
  },
  {
    id: "P-2404",
    jobCode: "JOB-2404",
    customerName: "บจก. กรีนเอ็นเนอร์ยี่ พลัส",
    address: "นิคมอุตสาหกรรมบางปู ซ.10",
    province: "สมุทรปราการ",
    capacityKw: 320.0,
    panelCount: 580,
    inverterModel: "Sungrow SG110CX",
    scheduledDate: iso(3),
    scheduledTime: "08:00 - 18:00",
    status: "pending",
    priority: "urgent",
    contactName: "วิศวกร ปรีชา",
    contactPhone: "086-111-2222",
    lat: 13.5234,
    lng: 100.6612,
    documents: [
      { id: "d8", name: "Industrial SLD.pdf", type: "blueprint", thumbnail: "📐" },
    ],
  },
  {
    id: "P-2405",
    jobCode: "JOB-2405",
    customerName: "คุณธนกร ทองดี",
    address: "12 ซ.รามคำแหง 24",
    province: "กรุงเทพมหานคร",
    capacityKw: 5.5,
    panelCount: 10,
    inverterModel: "Solis Mini 5G",
    scheduledDate: iso(5),
    scheduledTime: "09:00 - 12:00",
    status: "pending",
    priority: "normal",
    contactName: "คุณธนกร",
    contactPhone: "082-444-7788",
    lat: 13.7563,
    lng: 100.6231,
    documents: [
      { id: "d9", name: "House Layout.jpg", type: "blueprint", thumbnail: "📐" },
    ],
  },
  {
    id: "P-2400",
    jobCode: "JOB-2400",
    customerName: "ร้านกาแฟ Sunbean",
    address: "9 ถ.สุขุมวิท 49",
    province: "กรุงเทพมหานคร",
    capacityKw: 8.8,
    panelCount: 16,
    inverterModel: "Fronius Primo 8.2",
    scheduledDate: iso(-2),
    scheduledTime: "10:00 - 15:00",
    status: "completed",
    priority: "normal",
    contactName: "คุณนิว",
    contactPhone: "090-222-3344",
    lat: 13.7307,
    lng: 100.5697,
    documents: [
      { id: "d10", name: "Completion Photo.jpg", type: "site_photo", thumbnail: "✅" },
    ],
  },
];

export const STATUS_META: Record<JobStatus, { label: string; color: string; dot: string }> = {
  pending: { label: "รอเริ่มงาน", color: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
  in_progress: { label: "เริ่มงานแล้ว", color: "bg-info/10 text-info", dot: "bg-info" },
  installing: { label: "กำลังติดตั้ง", color: "bg-warning/15 text-warning", dot: "bg-warning" },
  completed: { label: "เสร็จสิ้น", color: "bg-success/10 text-success", dot: "bg-success" },
};
