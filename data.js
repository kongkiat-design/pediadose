// ฐานข้อมูลยา แหล่งอ้างอิง และสูตรคำนวณของ PediaDose แก้ไฟล์นี้เฉพาะเมื่อต้องการเปลี่ยนข้อมูลทางคลินิก
{
const S={
py:['ตารางขนาดยาในเด็ก pyh.moph.go.th (ไฟล์สร้างกุมภาพันธ์ 2564)','https://pyh.moph.go.th/images/department_in_hospital/pharmacy/Pediatic-Dosage2.pdf'],
at:['กลุ่มงานเภสัชกรรม รพ.อ่างทอง ขนาดยาที่ใช้ในเด็ก ธันวาคม 2552','https://ath.moph.go.th/pharmacy/pediatricdose.pdf'],
nd:['อย. เอกสารกำกับยา roxithromycin 150 มก. (2567)','https://ndi.fda.moph.go.th/uploads/drug_detail_corporation/doc/word/1266/ca97fa2ca087f43e44b37991ffa821d8-a1.pdf'],
fd:['US FDA OTC Monograph M012 ยาหวัด ไอ ภูมิแพ้ (2022)','https://www.accessdata.fda.gov/drugsatfda_docs/omuf/Order/OTC%20Monograph_M012-Cough%20Cold%20Allergy%20Bronchodilator%20and%20Antiasthmatic%20Drug%20Products%20for%20OTC%20Human%20Use%2010.14.2022_0.pdf'],
em:['EMA ข้อจำกัดการใช้ domperidone','https://www.ema.europa.eu/news/cmdh-confirms-recommendations-restricting-use-domperidone-containing-medicines'],
gv:['MHRA Drug Safety Update, domperidone (ธันวาคม 2019)','https://gov.uk/drug-safety-update/domperidone-for-nausea-and-vomiting-lack-of-efficacy-in-children-reminder-of-contraindications-in-adults-and-adolescents'],
hy:['EMA ข้อจำกัดการใช้ hydroxyzine','https://www.ema.europa.eu/news/new-restrictions-minimise-risks-effects-heart-rhythm-hydroxyzine-containing-medicines'],
ce:['Drugs.com, Cefaclor monograph','https://www.drugs.com/monograph/Cefaclor.html'],
al:['Drugs.com, Albuterol oral solution label','https://www.drugs.com/pro/albuterol-oral-solution.html'],
pd:['AAPD, Useful Medications for Oral Conditions','https://www.aapd.org/globalassets/media/policies_guidelines/r_usefulmedications.pdf'],
tc:['RxList, Tetracycline','https://www.rxlist.com/tetracycline/generic-drug.htm'],
na:['บทความทบทวน N-acetylcysteine ในเด็ก (2025)','https://pmc.ncbi.nlm.nih.gov/articles/PMC12657002'],
va:['UK SmPC, Sodium valproate','https://www.medicines.org.uk/emc/product/517/smpc'],
ri:['RCH Melbourne, Iron deficiency','https://www.rch.org.au/clinicalguide/guideline_index/iron_deficiency'],
as:['แนวทางการวินิจฉัยและรักษาโรคหืดในประเทศไทยสำหรับผู้ป่วยเด็ก (ฉบับย่อ) พ.ศ. 2564','https://thaipedlung.org/Media/media-20210727044055.pdf'],
af:['แนวทางโรคหืดในเด็ก พ.ศ. 2564 (ฉบับสมบูรณ์)','https://allergy.or.th/2016/pdf/2021/Final-Thai-Pediatric-Asthma-Guideline-2021_AAIAT-TPRC_Full_Version_24Jun2022.pdf'],
fl:['กรมการแพทย์ คำแนะนำการรักษาผู้ป่วยไข้หวัดใหญ่ ฉบับปรับปรุง 2 ตุลาคม 2566','https://fakthahospital.moph.go.th/images/PDF/PCT/25661002152648PM_Flu_n_021023.pdf'],
an:['แนวทางเวชปฏิบัติการแพ้ชนิดรุนแรง (ฉบับร่าง 24 ตุลาคม 2559 ของแนวทาง พ.ศ. 2560)','https://www.allergy.or.th/2016/pdf/Draft_full_CPG_Thai_Anaphylaxis%20_2017_for_AAIAT.pdf'],
a2:['กุมารเวชศาสตร์ จุฬาฯ บท Anaphylaxis (อ้างแนวทางไทย พ.ศ. 2560)','https://ped.md.chula.ac.th/wp-content/uploads/2024/08/CUPA22-EBook-06.pdf'],
ur:['แนวทางรักษาโรคลมพิษ/แองจิโออีดีมา พ.ศ. 2557','https://www.allergy.or.th/2016/pdf/Thai_CPG_Urticaria_2557.pdf'],
mp:['สำนักการแพทย์ กทม. แนวทาง Pneumonia เด็ก (อ้างสมาคมโรคระบบหายใจฯ พ.ศ. 2562)','https://amr.msdbangkok.go.th/cpg-data/p-02-res-02-pneumonia/'],
mu:['สำนักการแพทย์ กทม. แนวทาง URI เด็ก','https://amr.msdbangkok.go.th/cpg-data/p-02-res-01-uri/'],
mg:['สำนักการแพทย์ กทม. แนวทาง Diarrhea เด็ก (อ้างแนวทางโรคท้องร่วงในเด็กของไทย)','https://amr.msdbangkok.go.th/cpg-data/p-04-gi-01-diarrhea/'],
mt:['สำนักการแพทย์ กทม. แนวทาง UTI เด็ก','https://amr.msdbangkok.go.th/cpg-data/p-05-uti-01-uti/'],
mc:['สำนักการแพทย์ กทม. แนวทาง Meningoencephalitis เด็ก (อ้างแนวทาง พ.ศ. 2557)','https://amr.msdbangkok.go.th/cpg-data/p-06-cns-01-menigoencephalitis/'],
cg:['กุมารเวชศาสตร์ จุฬาฯ บทโรคท้องร่วงเฉียบพลัน (อ้างแนวทาง พ.ศ. 2562)','https://ped.md.chula.ac.th/wp-content/uploads/2024/08/CUPA23-EBook-22.pdf'],
ct:['กุมารเวชศาสตร์ จุฬาฯ บทโรคติดเชื้อทางเดินปัสสาวะในเด็ก','https://ped.md.chula.ac.th/wp-content/uploads/2024/08/CUPA23-EBook-06.pdf'],
bp:['โรงพยาบาลบ่อพลอย CPG Dengue 1 กรกฎาคม 2568','http://www.bophloihospital.com/upload/doc/1326-CPGDengue.pdf'],
ps:['เภสัชศาสตร์ ม.สงขลานครินทร์ ข้อควรระวังยาไอบูโพรเฟน','https://drug.pharmacy.psu.ac.th/index.php/article/general-articles/ibuprofen-precaution'],
ra:['ศูนย์พิษวิทยารามาธิบดี แนวทาง Status Epilepticus 19 กรกฎาคม 2564','https://www.rama.mahidol.ac.th/poisoncenter/sites/default/files/public/Protocol/45_Status%20Epilepticus.pdf'],
rc:['RCH Melbourne, Acute pain management','https://www.rch.org.au/clinicalguide/guideline_index/Analgesia_and_sedation/'],
cp:['Canadian Paediatric Society, Convulsive status epilepticus','https://cps.ca/documents/position/emergency-management-of-the-paediatric-patient-with-convulsive-status-epilepticus'],
aa:['American Family Physician, Croup: Rapid Evidence Review (2026)','https://www.aafp.org/afp/2026/0300/croup'],
ka:['KASIC Pediatric Outpatient Treatment Guide (2024)','https://kymdro.org/kasic/wp-content/uploads/2024/07/KASIC-Pediatric-Outpatient-Treatment-Guide.pdf'],
uc:['UCSF Pediatric Dosing Card 2025','https://idmp.ucsf.edu/sites/g/files/tkssra4251/f/wysiwyg/PediDosingCard%202025%20Version_1.pdf'],
st:['Stanford Children’s Antimicrobial Dosing Quick Reference','https://www.stanfordchildrens.org/content/dam/sch/content-public/pdf/antimicrobial-stewardship-program/antibiogram-and-antimicrobial-dosing-quick-reference.pdf'],
ql:['Children’s Health Queensland, Paediatric Antibiocard','https://www.childrens.health.qld.gov.au/__data/assets/pdf_file/0037/176878/Antibiocard.pdf'],
vu:['Vanderbilt Children’s, UTI Practice Guideline (มิถุนายน 2026)','https://www.vumc.org/childrens-quality-safety/sites/default/files/public_files/Urinary-Tract-Infection-Practice-Guideline_06.2026.pdf'],
bc:['คู่มือการใช้ยาอย่างสมเหตุผลในโรคเบื้องต้น บทโรคหวัด (นพ.พิสนธิ์ จงตระกูล)','https://web.bcnpy.ac.th/cdm/images/files/pdf/16-20-feb-58/4.pdf'],
ac:['American Family Physician, Treatment of the Common Cold (2019)','https://www.aafp.org/pubs/afp/issues/2019/0901/p281.html'],
nk:['โรงพยาบาลนครธน ศูนย์สุขภาพเด็ก วิธีล้างจมูกในเด็ก (2563)','https://www.nakornthon.com/th/article/nasal-irrigation'],
rh:['แนวทางเวชปฏิบัติโรคจมูกอักเสบภูมิแพ้ในคนไทย ฉบับปรับปรุง พ.ศ. 2565','https://he02.tci-thaijo.org/index.php/rcotJ/article/view/258260'],
ph:['สภาเภสัชกรรม แนวทางการดูแลโรคภูมิแพ้ฉบับพัฒนา','https://ccpe.pharmacycouncil.org/showfile.php?file=1428'],
cb:['กุมารเวชศาสตร์ จุฬาฯ บท Rational Practice for Viral Bronchiolitis','https://ped.md.chula.ac.th/wp-content/uploads/2024/08/CUPA23-EBook-24.pdf'],
cc:['กุมารเวชศาสตร์ จุฬาฯ บทภาวะท้องผูกในเด็ก','https://ped.md.chula.ac.th/wp-content/uploads/2024/08/CUPA23-EBook-21.pdf'],
hf:['กุมารเวชศาสตร์ ม.นเรศวร โรคมือเท้าปาก','https://med.nu.ac.th/dpmed/fileKnowledge/384_2022-12-06.pdf'],
me:['Merck Manual Professional, Febrile Seizures','https://www.merckmanuals.com/professional/pediatrics/neurologic-disorders-in-children/febrile-seizures'],
sk:['Vanderbilt Children’s, SSTI Practice Guideline (เมษายน 2026)','https://www.vumc.org/childrens-quality-safety/sites/default/files/public_files/SSTI-Peds-CPG_04.2026_FINAL.pdf']};
const C=['ไข้และปวด','แพ้รุนแรง','ชัก','หืดและครูป','คอ หู ไซนัส','ปอดบวม','ไข้หวัดใหญ่','ท้องร่วง','ทางเดินปัสสาวะ','ติดเชื้อในสมอง','ลมพิษ','หวัดและไอ','ทางเดินอาหาร','ปฏิชีวนะทั่วไป','พยาธิและเชื้อรา','ธาตุเหล็กและวิตามิน'];
const TG={A:'แนวทางไทย',B:'สถาบันไทย',C:'ต่างประเทศ',D:'ตารางยา รพ.'};
// ความแรงยา [ป้าย, ปริมาณยาต่อหน่วย, หน่วย]
const ml=(a,b=5)=>[`${a} มก./${b} มล.`,a/b,'มล.'],tb=a=>[`เม็ด/แคปซูล ${a} มก.`,a,'เม็ด'];
const AM=[ml(125),ml(250),tb(250),tb(500)],AC=[ml(200),ml(400),tb(875)],ES=[ml(600)],CX=[ml(125),ml(250),tb(250),tb(500)],AZ=[ml(200),tb(250)],CL=[ml(125),ml(250),tb(250),tb(500)],CD=[ml(125),tb(100)],CF=[ml(100),tb(100),tb(200)],TS=[ml(40),tb(80),tb(160)],CI=[tb(250),tb(500)],PR=[tb(5)];
// t: day = ต่อ กก. ต่อวัน, dose = ต่อ กก. ต่อครั้ง, fix = ขนาดคงที่ตามอายุ/น้ำหนัก
// n = จำนวนครั้งต่อวัน, cd = สูงสุดต่อครั้ง, cy = สูงสุดต่อวัน, a = ช่วงอายุ (เดือน) [ต่ำสุด, ต่ำกว่า], f = renal/penicillin/ceph/g6pd
const PS=a=>a<72?15:a<144?30:60,FE=[['น้ำเชื่อม 30 มก. ธาตุเหล็ก/5 มล.',6,'มล.'],['หยด 15 มก. ธาตุเหล็ก/0.6 มล.',25,'มล.']];
const CW=a=>a<24?'อายุต่ำกว่า 2 ปีไม่ควรใช้ยาแก้หวัดแก้ไอ เพราะเสี่ยงอาการข้างเคียงรุนแรง':a<72?'อายุต่ำกว่า 6 ปี ชั่งประโยชน์กับความเสี่ยงก่อนใช้ยาแก้หวัดแก้ไอ และระวังตัวยาซ้ำในยาสูตรผสม':'ระวังตัวยาซ้ำในยาสูตรผสม';
const VP=a=>(a<36?'อายุต่ำกว่า 3 ปีเสี่ยงตับอักเสบรุนแรงสูงสุด ':'')+'ห้ามใช้ในโรคตับและ POLG ผู้หญิงวัยเจริญพันธุ์ต้องคุมกำเนิดเพราะเสี่ยงทารกพิการ';
const TH='ตรวจแยกธาลัสซีเมียก่อนให้ธาตุเหล็กเพื่อรักษา เก็บให้พ้นมือเด็กเพราะกินเกินเป็นพิษรุนแรง',MB=a=>a<24?'ข้อมูลความปลอดภัยในอายุต่ำกว่า 2 ปีมีจำกัด':'';
const D=[
{id:'para',c:0,d:'Paracetamol',i:'กิน ลดไข้หรือปวด',t:'dose',lo:10,hi:15,q:'ทุก 6 ชม. เมื่อมีอาการ ไม่เกิน 4 ครั้ง/วัน',cd:1000,k:'B',s:['bp'],m:['rc'],o:[ml(120),ml(250),['หยด 100 มก./มล.',100,'มล.'],tb(325),tb(500)],w:(a)=>a<3?'อายุต่ำกว่า 3 เดือนที่มีไข้ ต้องประเมินหาสาเหตุก่อนให้ยาลดไข้':'รวม paracetamol จากยาทุกชนิดที่ได้รับ ยาหยดเข้มข้นกว่ายาน้ำมาก ตรวจความแรงก่อนตวง'},
{id:'ibu',c:0,d:'Ibuprofen',i:'กินพร้อมอาหาร ลดไข้หรือปวด',t:'dose',lo:5,hi:10,q:'ทุก 8 ชม. (ไม่เกิน 3 ครั้ง/วัน)',cd:400,a:[6,216],k:'B',s:['ps'],m:['rc'],o:[ml(100),tb(200),tb(400)],f:'r',w:'ห้ามใช้เมื่อเป็นหรือสงสัยไข้เลือดออก หลีกเลี่ยงเมื่อขาดน้ำหรือมีเลือดออก เอกสารไทยให้ได้ทุก 6-8 ชม. ไม่เกิน 40 มก./กก./วัน ส่วน RCH จำกัด 30 มก./กก./วัน หน้านี้ใช้ค่าที่ต่ำกว่า'},
{id:'epi',c:1,d:'Epinephrine 1:1,000',i:'IM ต้นขาด้านหน้าข้าง ยาตัวแรกของ anaphylaxis',t:'dose',lo:.01,hi:.01,q:'ซ้ำได้ทุก 5-15 นาที',cd:.3,k:'A',s:['an','a2'],o:[['1 มก./มล. (1:1,000)',1,'มล.']],w:'เพดาน 0.3 มก. เป็นของเด็กก่อนวัยรุ่นที่หนักไม่เกิน 35-40 กก. แนวทางเดียวกันให้ผู้ใหญ่ได้ถึง 0.5 มก.'},
{id:'epid',c:1,d:'Epinephrine IV drip',i:'เมื่อไม่ตอบสนองต่อ IM และสารน้ำ',t:'dose',lo:.1,hi:.1,u:'มคก./นาที',per:'มคก./กก./นาที',q:'ขนาดเริ่มต้น ปรับตามความดันโลหิต',k:'A',s:['an','a2'],w:'ให้ในหน่วยวิกฤตและติดตาม ECG ต่อเนื่อง'},
{id:'bolus',c:1,d:'สารน้ำ crystalloid',i:'IV เมื่อความดันโลหิตต่ำ',t:'dose',lo:10,hi:20,u:'มล.',q:'ใน 5-10 นาทีแรก',k:'A',s:['an','a2']},
{id:'cpm',c:1,d:'Chlorpheniramine',i:'IV/IM ยาเสริม',t:'dose',lo:.25,hi:.25,q:'ต่อครั้ง',cd:5,k:'A',s:['an'],o:[['10 มก./มล.',10,'มล.']],w:'แนวทางระบุเพดานเป็นช่วง 2.5-5 มก. ห้ามใช้แทน epinephrine'},
{id:'hca',c:1,d:'Hydrocortisone',i:'IV/IM ยาเสริมใน anaphylaxis',t:'dose',lo:4,hi:8,q:'ต่อครั้ง',cd:100,k:'A',s:['an']},
{id:'mpa',c:1,d:'Methylprednisolone',i:'IV/IM ยาเสริมใน anaphylaxis',t:'dose',lo:1,hi:2,q:'ต่อครั้ง',cd:50,k:'A',s:['an']},
{id:'pra',c:1,d:'Prednisolone',i:'กิน หลัง anaphylaxis',t:'day',lo:1,hi:2,n:[1,2],cy:40,k:'A',s:['an'],o:PR},
{id:'glu',c:1,d:'Glucagon',i:'IV ใน anaphylaxis ที่ได้ยา beta-blocker',t:'dose',lo:.02,hi:.03,q:'ต่อครั้ง',cd:1,k:'A',s:['an'],w:'ระวังอาเจียนและสำลัก'},
{id:'dziv',c:2,d:'Diazepam IV',i:'หยุดชัก',t:'dose',lo:.15,hi:.2,q:'ฉีดช้าอย่างน้อย 2 นาที',cd:a=>a<60?5:10,k:'B',s:['ra'],m:['cp'],o:[['5 มก./มล.',5,'มล.']],w:'เอกสารรามาธิบดีไม่ได้แยกขนาดเฉพาะเด็ก ส่วนแนวทางแคนาดาใช้ 0.3 มก./กก. เตรียมช่วยหายใจ'},
{id:'dzpr',c:2,d:'Diazepam สวนทวาร',i:'หยุดชักเมื่อยังไม่มี IV',t:'dose',lo:.5,hi:.5,q:'ครั้งเดียว',cd:20,k:'C',s:['cp'],o:[['5 มก./มล.',5,'มล.']],w:'เฝ้าระวังการกดการหายใจ'},
{id:'mzim',c:2,d:'Midazolam IM หรือพ่นจมูก',i:'หยุดชักเมื่อยังไม่มี IV',t:'dose',lo:.2,hi:.2,q:'ครั้งเดียว',cd:10,k:'C',s:['cp'],o:[['5 มก./มล.',5,'มล.'],['1 มก./มล.',1,'มล.']],w:'ทางจมูกให้ไม่เกิน 5 มก. ต่อข้าง เอกสารรามาธิบดีใช้ IM 5 มก. เมื่อหนักต่ำกว่า 40 กก. ซึ่งสูงกว่าค่านี้ในเด็กเล็ก เฝ้าระวังการหายใจ'},
{id:'mzbu',c:2,d:'Midazolam กระพุ้งแก้ม',i:'หยุดชักเมื่อยังไม่มี IV',t:'dose',lo:.5,hi:.5,q:'ครั้งเดียว',cd:10,k:'C',s:['cp'],o:[['5 มก./มล.',5,'มล.']],w:'เฝ้าระวังการกดการหายใจ'},
{id:'lev',c:2,d:'Levetiracetam IV',i:'ชักต่อเนื่อง ยาลำดับสอง',t:'dose',lo:60,hi:60,q:'หยดใน 5-15 นาที',cd:3000,k:'C',s:['cp'],o:[['100 มก./มล. (ก่อนเจือจาง)',100,'มล.']],f:'r'},
{id:'phy',c:2,d:'Phenytoin IV',i:'ชักต่อเนื่อง ยาลำดับสอง',t:'dose',lo:15,hi:20,q:'ไม่เร็วกว่า 1 มก./กก./นาที',cd:1000,k:'B',s:['ra'],m:['cp'],o:[['50 มก./มล. (ก่อนเจือจาง)',50,'มล.']],w:'ผสมใน NSS เท่านั้น ติดตาม ECG และความดันโลหิต ถ้าได้ phenytoin อยู่แล้วต้องลดขนาด'},
{id:'phb',c:2,d:'Phenobarbital IV',i:'ชักต่อเนื่อง ยาลำดับสอง',t:'dose',lo:20,hi:20,q:'ไม่เร็วกว่า 1 มก./กก./นาที',cd:1000,k:'C',s:['cp'],o:[['200 มก./มล. (ก่อนเจือจาง)',200,'มล.']],w:'ถ้าได้ phenobarbital อยู่แล้วต้องลดขนาด เฝ้าระวังการหายใจ โดยเฉพาะเมื่อได้ benzodiazepine มาก่อน'},
{id:'d25',c:2,d:'D25W',i:'IV เมื่อน้ำตาลในเลือดต่ำ',t:'dose',lo:2,hi:2,u:'มล.',q:'ครั้งเดียว',k:'B',s:['ra'],w:'เข้มข้นสูง ระวังยารั่วออกนอกหลอดเลือด'},
{id:'sal',c:3,d:'Salbutamol พ่นฝอยละออง',i:'หืดกำเริบ',t:'fix',x:a=>a<60?[2.5,2.5]:[2.5,5],q:'ทุก 20 นาทีในชั่วโมงแรก จากนั้นทุก 1-6 ชม.',k:'A',s:['as','af'],o:[['2.5 มก./2.5 มล.',1,'มล.'],['5 มก./มล.',5,'มล.']]},
{id:'ipr',c:3,d:'Ipratropium พ่นฝอยละออง',i:'หืดกำเริบ ให้ร่วมกับ salbutamol',t:'fix',u:'มคก.',x:(a,w)=>w<=20?[250,250]:[500,500],q:'ทุก 20 นาทีในชั่วโมงแรก จากนั้นทุก 6 ชม.',k:'A',s:['as','af']},
{id:'bud',c:3,d:'Budesonide พ่นฝอยละออง',i:'หืดกำเริบ เป็นทางเลือก',t:'fix',x:()=>[.5,1],q:'ซ้ำทุก 20 นาทีได้ไม่เกิน 3 ครั้งในชั่วโมงแรก',k:'A',s:['as'],o:[['0.5 มก./2 มล.',.25,'มล.'],['1 มก./2 มล.',.5,'มล.']]},
{id:'prd',c:3,d:'Prednisolone',i:'กิน หืดกำเริบ นาน 3-5 วัน',t:'day',lo:1,hi:2,n:[1,2],cy:a=>a<24?20:a<72?30:40,k:'A',s:['as','af'],o:PR},
{id:'dxa',c:3,d:'Dexamethasone',i:'หืดกำเริบ กินวันละครั้งไม่เกิน 2 วัน',t:'dose',lo:.15,hi:.6,q:'วันละ 1 ครั้ง ไม่เกิน 2 วัน',cd:10,k:'A',s:['as','af'],o:[tb(.5),tb(4),['4 มก./มล.',4,'มล.']],w:'ขนาด IM/IV คือ 0.6 มก./กก. ครั้งเดียว เพดาน 10 มก. มาจากขนาดครั้งเดียวในฉบับสมบูรณ์'},
{id:'mps',c:3,d:'Methylprednisolone IV',i:'หืดกำเริบ',t:'dose',lo:1,hi:1,q:'ทุก 6 ชม.',cd:60,k:'A',s:['as','af']},
{id:'hcs',c:3,d:'Hydrocortisone IV',i:'หืดกำเริบ',t:'dose',lo:5,hi:5,q:'ทุก 6 ชม.',cd:250,k:'A',s:['as','af']},
{id:'mgs',c:3,d:'Magnesium sulfate IV',i:'หืดกำเริบรุนแรง',t:'dose',lo:25,hi:50,q:'ครั้งเดียว หยดใน 20-60 นาที',cd:2000,k:'A',s:['as','af'],o:[['50% (500 มก./มล. ก่อนเจือจาง)',500,'มล.']],f:'r',w:'ต้องเจือจางก่อนให้ เฝ้าระวังความดันโลหิตต่ำและการหายใจ'},
{id:'ter',c:3,d:'Terbutaline SC',i:'หืดกำเริบ',t:'dose',lo:.01,hi:.01,q:'ซ้ำได้ 1 ครั้งหลัง 20 นาที',cd:.25,k:'A',s:['as','af'],o:[['0.5 มก./มล.',.5,'มล.']]},
{id:'crp',c:3,d:'Dexamethasone',i:'ครูป ครั้งเดียว',t:'dose',lo:.6,hi:.6,q:'ครั้งเดียว',cd:12,k:'C',s:['aa'],o:[tb(.5),tb(4),['4 มก./มล.',4,'มล.']]},
{id:'amg',c:4,d:'Amoxicillin',i:'คออักเสบจาก group A streptococcus นาน 10 วัน',t:'day',lo:50,hi:50,n:[2,1],cy:1000,k:'B',s:['mu'],o:AM,f:'rp'},
{id:'amo',c:4,d:'Amoxicillin ขนาดสูง',i:'หูชั้นกลางอักเสบ หรือไซนัสอักเสบ',t:'day',lo:80,hi:90,n:[2,3],cy:4000,k:'B',s:['mu'],m:['ka'],o:AM,f:'rp',w:'หูชั้นกลางอักเสบ 10-14 วัน หรือ 5-7 วันถ้าอาการหาย เอกสารให้ช่วงกว้าง 50-90 มก./กก./วัน และใช้ 80-90 ในรายที่เสี่ยงเชื้อดื้อยา'},
{id:'aco',c:4,d:'Amoxicillin-clavulanate สูตร 14:1',i:'หูชั้นกลางหรือไซนัสอักเสบที่ไม่ดีขึ้น',t:'day',lo:80,hi:90,n:[2],cy:4000,k:'B',s:['mu'],m:['ka'],o:ES,f:'rp',w:'คำนวณจาก amoxicillin ขนาดนี้ต้องใช้สูตร clavulanate ต่ำ (14:1) สูตร 7:1 จะได้ clavulanate มากเกินและท้องเสีย'},
{id:'cdo',c:4,d:'Cefdinir',i:'ทางเลือกในหูหรือไซนัสอักเสบ',t:'day',lo:14,hi:14,n:[2,1],cy:600,a:[6,216],k:'B',s:['mu','mp'],m:['vu'],o:CD,f:'rc'},
{id:'cto',c:4,d:'Cefditoren',i:'ทางเลือกในหูหรือไซนัสอักเสบ',t:'day',lo:9,hi:18,n:[3,2],k:'B',s:['mu','mp'],o:[tb(100)],f:'rc'},
{id:'cxg',c:4,d:'Cephalexin',i:'คออักเสบ แพ้ penicillin แบบไม่ใช่ type I นาน 10 วัน',t:'dose',lo:20,hi:20,q:'วันละ 2 ครั้ง',cd:500,k:'B',s:['mu'],o:CX,f:'rc'},
{id:'clg',c:4,d:'Clindamycin',i:'คออักเสบ แพ้ penicillin แบบ type I นาน 10 วัน',t:'dose',lo:7,hi:7,q:'วันละ 3 ครั้ง',cd:300,k:'B',s:['mu'],o:[tb(150),tb(300)]},
{id:'crg',c:4,d:'Clarithromycin',i:'คออักเสบ แพ้ penicillin แบบ type I นาน 10 วัน',t:'day',lo:15,hi:15,n:[2],cy:500,a:[6,216],k:'B',s:['mu'],o:CL,f:'r'},
{id:'azg',c:4,d:'Azithromycin',i:'คออักเสบ แพ้ penicillin แบบ type I นาน 5 วัน',t:'day',lo:12,hi:12,n:[1],cy:500,a:[6,216],k:'B',s:['mu'],o:AZ},
{id:'ams',c:5,d:'Amoxicillin',i:'ปอดบวม ผู้ป่วยนอก 7-10 วัน',t:'day',lo:40,hi:50,n:[2,3],cd:1000,cy:3000,a:[2,216],k:'B',s:['mp'],m:['uc'],o:AM,f:'rp'},
{id:'amh',c:5,d:'Amoxicillin ขนาดสูง',i:'ปอดบวม สงสัยเชื้อดื้อยา 7-10 วัน',t:'day',lo:80,hi:90,n:[2],cy:4000,a:[2,216],k:'B',s:['mp'],m:['ka'],o:AM,f:'rp',w:'ใช้เมื่อได้ยาปฏิชีวนะใน 1-3 เดือน หรืออยู่สถานรับเลี้ยงเด็ก'},
{id:'aza',c:5,d:'Azithromycin วันที่ 1',i:'ปอดบวม atypical',t:'day',lo:10,hi:10,n:[1],cy:500,a:[60,216],k:'B',s:['mp'],o:AZ},
{id:'azb',c:5,d:'Azithromycin วันที่ 2-5',i:'ปอดบวม atypical',t:'day',lo:5,hi:5,n:[1],cy:250,a:[60,216],k:'B',s:['mp'],o:AZ},
{id:'crp2',c:5,d:'Clarithromycin',i:'ปอดบวม atypical 7-14 วัน',t:'day',lo:15,hi:15,n:[2],cy:1000,a:[60,216],k:'B',s:['mp'],o:CL,f:'r'},
{id:'ery',c:5,d:'Erythromycin',i:'ปอดบวม atypical 14 วัน',t:'day',lo:40,hi:50,n:[4],cy:2000,a:[60,216],k:'B',s:['mp'],o:[ml(125),tb(250)]},
{id:'dox',c:5,d:'Doxycycline',i:'ปอดบวม atypical 7-14 วัน',t:'day',lo:2,hi:4,n:[2],cy:200,a:[60,216],k:'B',s:['mp'],o:[tb(100)],w:a=>a<96?'อายุต่ำกว่า 8 ปี ระวังฟันเปลี่ยนสี พิจารณายาอื่นก่อน':''},
{id:'tsx',c:5,d:'Co-trimoxazole ขนาดสูง',i:'ปอดบวมจาก Pneumocystis (PCP) คิดจาก trimethoprim',t:'day',lo:15,hi:20,n:[4],cd:320,a:[2,216],k:'D',s:['py'],m:['uc'],o:TS,f:'rg',w:'ใช้ภายใต้การดูแลของผู้เชี่ยวชาญ ติดตาม CBC ไต และโพแทสเซียม ห้ามใช้เมื่อแพ้ sulfonamide'},
{id:'amp',c:5,d:'Ampicillin IV',i:'ปอดบวม ผู้ป่วยใน',t:'day',lo:150,hi:200,n:[4],cd:2000,a:[2,216],k:'B',s:['mp'],m:['uc'],f:'rp'},
{id:'pgs',c:5,d:'Penicillin G IV',i:'ปอดบวม ผู้ป่วยใน',t:'day',lo:200000,hi:250000,n:[4,6],u:'ยูนิต',cd:4e6,a:[2,216],k:'B',s:['mp'],m:['uc'],f:'rp'},
{id:'cro',c:5,d:'Ceftriaxone IV',i:'ปอดบวม ผู้ป่วยใน',t:'day',lo:50,hi:100,n:[1,2],cd:2000,cy:4000,a:[2,216],k:'B',s:['mp'],m:['uc','ql'],f:'c',w:'ห้ามให้ร่วมกับสารละลายที่มีแคลเซียม'},
{id:'ctx',c:5,d:'Cefotaxime IV',i:'ปอดบวม ผู้ป่วยใน',t:'day',lo:100,hi:200,n:[4,3],cd:2000,a:[2,216],k:'B',s:['mp'],m:['ql'],f:'rc'},
{id:'clx',c:5,d:'Cloxacillin IV',i:'ปอดบวม สงสัย S. aureus',t:'day',lo:100,hi:150,n:[4],cd:2000,a:[2,216],k:'B',s:['mp'],m:['uc'],f:'p',w:'รายที่มี empyema หรือ pneumatocele เอกสารใช้ 200-300 มก./กก./วัน เพดานเทียบจาก oxacillin ซึ่งเป็นยากลุ่มเดียวกัน'},
{id:'ose',c:6,d:'Oseltamivir',i:'รักษาไข้หวัดใหญ่ 5 วัน',t:'fix',x:(a,w)=>a<12?[Math.min(3*w,30),Math.min(3*w,30)]:w<=15?[30,30]:w<=23?[45,45]:w<=40?[60,60]:[75,75],q:'วันละ 2 ครั้ง',k:'A',s:['fl'],o:[['12 มก./มล.',12,'มล.'],['6 มก./มล.',6,'มล.'],['10 มก./มล. (เตรียมจากแคปซูล)',10,'มล.'],tb(30),tb(45),tb(75)],f:'r',w:'อายุต่ำกว่า 1 ปีใช้ 3 มก./กก./ครั้ง ห้ามใช้กับทารกเกิดก่อนกำหนดโดยไม่ปรึกษาผู้เชี่ยวชาญ ไม่พบฉบับที่ใหม่กว่า 2 ตุลาคม 2566'},
{id:'orl',c:7,d:'ORS ขาดน้ำเล็กน้อย',i:'ทดแทนน้ำ',t:'dose',lo:50,hi:50,u:'มล.',q:'รวมใน 4 ชม.',k:'B',s:['cg']},
{id:'orm',c:7,d:'ORS ขาดน้ำปานกลาง',i:'ทดแทนน้ำ',t:'dose',lo:100,hi:100,u:'มล.',q:'รวมใน 4 ชม.',k:'B',s:['cg'],w:'ขาดน้ำรุนแรงหรือช็อกต้องให้สารน้ำทาง IV'},
{id:'ors',c:7,d:'ORS ชดเชยอุจจาระ',i:'ทุกครั้งที่ถ่ายเหลว',t:'dose',lo:10,hi:10,u:'มล.',q:'ต่อการถ่ายเหลว 1 ครั้ง',cd:240,k:'B',s:['cg']},
{id:'zn',c:7,d:'Zinc (elemental)',i:'10-14 วัน',t:'fix',x:a=>a<6?[10,10]:[20,20],q:'วันละ 1 ครั้ง',k:'B',s:['cg'],o:[ml(10),ml(20)]},
{id:'cis',c:7,d:'Ciprofloxacin',i:'Shigella 3-5 วัน',t:'day',lo:20,hi:40,n:[2],cy:1500,k:'B',s:['mg','cg'],o:CI,f:'rg'},
{id:'nor',c:7,d:'Norfloxacin',i:'Shigella 3-5 วัน',t:'day',lo:10,hi:20,n:[2],cy:800,k:'B',s:['mg'],o:[tb(100),tb(200),tb(400)],f:'rg'},
{id:'crs',c:7,d:'Ceftriaxone IV',i:'Shigella 3-5 วัน',t:'day',lo:50,hi:100,n:[1],cy:2000,k:'B',s:['cg'],m:['mg'],f:'c',w:'ห้ามให้ร่วมกับสารละลายที่มีแคลเซียม'},
{id:'azc',c:7,d:'Azithromycin',i:'Campylobacter 3 วัน',t:'day',lo:10,hi:10,n:[1],cy:500,k:'B',s:['cg'],m:['mg'],o:AZ},
{id:'azv',c:7,d:'Azithromycin',i:'อหิวาตกโรค ครั้งเดียว',t:'dose',lo:20,hi:20,q:'ครั้งเดียว',cd:1000,k:'B',s:['cg'],o:AZ},
{id:'mtz',c:7,d:'Metronidazole',i:'C. difficile 10 วัน',t:'day',lo:30,hi:40,n:[4],cd:500,k:'B',s:['cg'],m:['uc'],o:[ml(200),tb(200),tb(400)],w:'หยุดยาปฏิชีวนะที่เป็นสาเหตุถ้าทำได้'},
{id:'cfu',c:8,d:'Cefixime',i:'รักษา UTI',t:'day',lo:8,hi:8,n:[2,1],cy:400,a:[2,216],k:'B',s:['ct','mt'],m:['vu'],o:CF,f:'rc',w:'UTI ส่วนล่างไม่มีไข้ 3-5 วัน ส่วนบนหรือไข้สูง 7-14 วัน'},
{id:'acu',c:8,d:'Amoxicillin-clavulanate',i:'รักษา UTI',t:'day',lo:40,hi:50,n:[2],cd:875,a:[2,216],k:'B',s:['ct'],m:['uc'],o:AC,f:'rp',w:'คำนวณจาก amoxicillin'},
{id:'cxu',c:8,d:'Cephalexin',i:'รักษา UTI',t:'day',lo:50,hi:100,n:[4],cd:1000,a:[2,216],k:'B',s:['ct','mt'],m:['vu'],o:CX,f:'rc'},
{id:'tsu',c:8,d:'Co-trimoxazole',i:'รักษา UTI คิดจาก trimethoprim',t:'day',lo:8,hi:12,n:[2],cy:320,a:[2,216],k:'B',s:['ct'],m:['vu'],o:TS,f:'rg',w:'หน่วยมิลลิกรัมคือ trimethoprim ห้ามใช้เมื่อแพ้ sulfonamide'},
{id:'ciu',c:8,d:'Ciprofloxacin',i:'รักษา UTI เมื่อไม่มีทางเลือกอื่น',t:'day',lo:20,hi:40,n:[2],cd:750,a:[2,216],k:'B',s:['ct'],m:['uc'],o:CI,f:'rg'},
{id:'cru',c:8,d:'Ceftriaxone IV',i:'รักษา UTI',t:'day',lo:75,hi:75,n:[1],cy:2000,a:[2,216],k:'B',s:['ct','mt'],m:['uc'],f:'c',w:'ห้ามให้ร่วมกับสารละลายที่มีแคลเซียม'},
{id:'gen',c:8,d:'Gentamicin IV',i:'รักษา UTI',t:'day',lo:5,hi:7,n:[1],cy:a=>a<120?320:560,a:[2,216],k:'B',s:['ct','mt'],m:['ql'],f:'r',w:'ติดตามระดับยาและการทำงานของไต เด็กอ้วนต้องปรับน้ำหนักที่ใช้คำนวณ'},
{id:'ami',c:8,d:'Amikacin IV',i:'รักษา UTI',t:'day',lo:15,hi:15,n:[1],cy:1500,a:[2,216],k:'B',s:['ct','mt'],m:['st'],f:'r',w:'ติดตามระดับยาและการทำงานของไต'},
{id:'tsp',c:8,d:'Co-trimoxazole ป้องกัน UTI',i:'คิดจาก trimethoprim',t:'day',lo:2,hi:2,n:[1],cy:100,a:[2,216],k:'B',s:['ct'],o:TS,f:'rg',w:'หน่วยมิลลิกรัมคือ trimethoprim ห้ามใช้เมื่อแพ้ sulfonamide ทบทวนความจำเป็นทุก 3-6 เดือน'},
{id:'nit',c:8,d:'Nitrofurantoin ป้องกัน UTI',i:'กินก่อนนอน',t:'day',lo:1,hi:2,n:[1],cy:100,k:'B',s:['ct'],o:[tb(50),tb(100)],f:'rg',w:'หลีกเลี่ยงเมื่อ GFR ต่ำกว่า 60'},
{id:'ctm',c:9,d:'Cefotaxime IV',i:'เยื่อหุ้มสมองอักเสบ อายุ 1-3 เดือน',t:'day',lo:225,hi:300,n:[4,3],cd:2000,a:[1,4],k:'B',s:['mc'],m:['ql'],f:'rc'},
{id:'crm',c:9,d:'Ceftriaxone IV',i:'เยื่อหุ้มสมองอักเสบ',t:'day',lo:100,hi:100,n:[2,1],cy:4000,k:'B',s:['mc'],m:['ql'],f:'c',w:a=>'ห้ามให้ร่วมกับสารละลายที่มีแคลเซียม'+(a>3?' เอกสารไทยที่อ่านได้ให้ขนาดเฉพาะอายุ 1-3 เดือน ช่วงอายุนี้ใช้ขนาดเดียวกันจาก Queensland':'')},
{id:'acv',c:9,d:'Acyclovir IV',i:'สมองอักเสบจาก HSV อายุ 3 เดือนถึง 12 ปี นาน 14-21 วัน',t:'day',lo:30,hi:45,n:[3],cd:1000,a:[3,144],k:'B',s:['mc'],m:['uc','ql'],f:'r',w:'หยดช้าอย่างน้อย 1 ชม. และให้สารน้ำเพียงพอเพื่อป้องกันไตบาดเจ็บ'},
{id:'acw',c:9,d:'Acyclovir IV',i:'สมองอักเสบจาก HSV อายุ 12 ปีขึ้นไป นาน 14-21 วัน',t:'day',lo:30,hi:30,n:[3],cd:1000,a:[144,216],k:'B',s:['mc'],m:['uc','ql'],f:'r',w:'หยดช้าอย่างน้อย 1 ชม. และให้สารน้ำเพียงพอเพื่อป้องกันไตบาดเจ็บ'},
{id:'cet',c:10,d:'Cetirizine',i:'อายุ 2 ถึงต่ำกว่า 6 ปี',t:'fix',x:()=>[2.5,2.5],q:'วันละ 2 ครั้ง (หรือ 5 มก. วันละครั้ง)',a:[24,72],k:'A',s:['ur'],o:[ml(5),tb(10)],f:'r'},
{id:'cew',c:10,d:'Cetirizine ตามน้ำหนัก',i:'ใช้ได้เมื่ออายุ 6 เดือนขึ้นไป',t:'day',lo:.25,hi:.25,n:[1,2],a:[6,216],k:'D',s:['py'],o:[ml(5),tb(10)],f:'r',w:a=>'เอกสารไม่ระบุอายุ หน้านี้จำกัดที่ 6 เดือนขึ้นไป'+(a>=24&&a<72?' ช่วงอายุ 2-5 ปี แนวทางลมพิษไทยใช้ 5 มก./วัน':'')},
{id:'lor',c:10,d:'Loratadine',i:'อายุ 2 ถึง 12 ปี',t:'fix',x:(a,w)=>w>30?[10,10]:[5,5],q:'วันละ 1 ครั้ง',a:[24,156],k:'A',s:['ur'],o:[ml(5),tb(10)]},
{id:'des',c:10,d:'Desloratadine',i:'อายุ 6 เดือน ถึง 11 ปี',t:'fix',x:a=>a<12?[1,1]:a<72?[1.25,1.25]:[2.5,2.5],q:'วันละ 1 ครั้ง',a:[6,144],k:'A',s:['ur'],o:[ml(2.5),tb(5)]},
{id:'fex',c:10,d:'Fexofenadine',i:'อายุ 6 เดือน ถึง 11 ปี',t:'fix',x:a=>a<24?[15,15]:[30,30],q:'วันละ 2 ครั้ง',a:[6,144],k:'A',s:['ur'],o:[ml(30),tb(60)],f:'r'},
// ยาจากเอกสาร รพ.อ่างทอง 2552 (k:'D') u:'cc' = เอกสารให้เป็นปริมาตร, st = ความแรงบนฉลาก, wm = น้ำหนักสูงสุดที่คำนวณเมื่อไม่มีเพดาน
{id:'vpi',c:2,d:'Sodium valproate เริ่มต้น',i:'กิน กันชัก',t:'day',lo:10,hi:15,n:[2,3,1],cy:2500,k:'D',s:['at'],m:['va'],o:[['200 มก./มล.',200,'มล.']],w:VP},
{id:'vpm',c:2,d:'Sodium valproate ต่อเนื่อง',i:'กิน กันชัก',t:'day',lo:30,hi:60,n:[2,3],cy:2500,k:'D',s:['at'],m:['va'],o:[['200 มก./มล.',200,'มล.']],w:a=>'เกิน 40 มก./กก./วันต้องติดตามเลือดและระดับยา เอกสารอังกฤษใช้ทั่วไป 20-30 มก./กก./วัน '+VP(a)},
{id:'sas',c:3,d:'Salbutamol กิน',i:'ขยายหลอดลม',t:'fix',x:(a,w)=>a<24?[Math.min(.1*w,2),Math.min(.1*w,2)]:a<72?[Math.min(.1*w,2),Math.min(.2*w,4)]:[2,2],q:'วันละ 3 ครั้ง',a:[1,180],k:'D',s:['py','at'],m:['al'],o:[ml(2)],w:a=>(a<24?'ฉลากสหรัฐฯ ไม่รับรองในอายุต่ำกว่า 2 ปี ':a<72?'เริ่มที่ 0.1 มก./กก./ครั้ง เพิ่มถึง 0.2 เมื่อไม่ตอบสนอง ':'')+'ยาพ่นได้ผลดีกว่าและผลข้างเคียงน้อยกว่ายากิน'},
{id:'pct',c:3,d:'Procaterol',i:'กิน ขยายหลอดลม',t:'dose',lo:.00125,hi:.00125,q:'ทุก 12 ชม.',cd:.025,k:'D',s:['at'],o:[['25 มคก./5 มล.',.005,'มล.']],w:'ขนาดคือ 1.25 มคก./กก./ครั้ง ไม่เกิน 25 มคก. (5 cc)'},
{id:'azo',c:4,d:'Azithromycin',i:'หูชั้นกลางหรือไซนัสอักเสบ นาน 3 วัน',t:'day',lo:10,hi:10,n:[1],cy:500,a:[6,216],k:'D',s:['at'],m:['mu'],o:[ml(200),['ซอง 100 มก.',100,'ซอง'],tb(250)],w:'แนวทาง กทม. ใช้เฉพาะเมื่อแพ้ penicillin แบบ type I ในขนาด 12 มก./กก./วัน'},
{id:'act',c:11,d:'Pseudoephedrine + triprolidine',i:'สูตร Actifed คิดจาก pseudoephedrine',t:'day',lo:4,hi:4,n:[3,4],cd:PS,k:'D',a:[24,156],s:['at'],m:['fd'],o:[ml(30)],w:a=>'ศูนย์ข้อมูลยามหิดลระบุว่า Actifed เลิกทะเบียนในไทยแล้ว ตรวจว่ามียาใช้จริงก่อนสั่ง '+CW(a)},
{id:'pse',c:11,d:'Pseudoephedrine',i:'ลดคัดจมูก',t:'day',lo:4,hi:4,n:[3,4],cd:PS,k:'D',a:[24,216],s:['at'],m:['fd'],o:[ml(30)],w:CW},
{id:'cpo',c:11,d:'Chlorpheniramine กิน',i:'น้ำมูก แพ้อากาศ',t:'day',lo:.35,hi:.35,n:[3,4],cd:a=>a<144?2:4,k:'D',s:['at','py'],m:['fd'],o:[ml(2)],w:CW},
{id:'dph',c:11,d:'Diphenhydramine',i:'แพ้ ไอ',t:'day',lo:5,hi:5,n:[3,4],cd:a=>a<144?25:50,cy:a=>a<144?150:300,a:[12,216],k:'D',s:['at'],m:['fd'],o:[ml(12.5)],w:a=>'ทำให้ง่วงมาก '+CW(a)},
{id:'hyd',c:11,d:'Hydroxyzine',i:'แพ้ คัน',t:'day',lo:1,hi:2,n:[3,4],cy:100,a:[6,216],k:'D',s:['at','py'],m:['hy'],o:[ml(10)],w:'2 มก./กก./วันคือขนาดสูงสุดตาม EMA เลี่ยงในผู้มีความเสี่ยง QT ยาว ทำให้ง่วง'},
{id:'ket',c:11,d:'Ketotifen',i:'ภูมิแพ้',t:'dose',lo:.025,hi:.025,q:'วันละ 2 ครั้ง',a:[6,216],k:'D',s:['at'],o:[ml(1)],w:'เอกสารไม่ระบุอายุขั้นต่ำ หน้านี้จำกัดที่ 6 เดือนขึ้นไป ทำให้ง่วง'},
{id:'gg',c:11,d:'Guaifenesin (glyceryl guaiacolate)',i:'ขับเสมหะ',t:'fix',x:(a,w)=>a<24?[3*w,3*w]:a<72?[50,100]:[100,200],q:'วันละ 3-4 ครั้ง',a:[1,144],k:'D',s:['at','py'],o:[ml(100)],w:CW},
{id:'brh',c:11,d:'Bromhexine',i:'ละลายเสมหะ',t:'fix',x:a=>a<24?[1,1]:a<72?[2,2]:a<132?[4,4]:[8,8],q:'วันละ 3-4 ครั้ง',k:'D',s:['at'],o:[ml(4)],w:CW},
{id:'nac',c:11,d:'N-acetylcysteine',i:'กิน ละลายเสมหะ',t:'day',lo:20,hi:30,n:[3,2],cy:600,k:'D',s:['at'],m:['na'],o:[['ซอง 200 มก.',200,'ซอง'],['ซอง 100 มก.',100,'ซอง']],w:a=>a<24?'บทความทบทวนไม่แนะนำในอายุต่ำกว่า 2 ปี เพราะเสี่ยงเสมหะมากและหายใจลำบาก':''},
{id:'sci',c:11,d:'Mist. Scill. Ammon.',i:'ขับเสมหะ',t:'fix',u:'cc',st:'ไม่ระบุความแรง',x:()=>[2.5,5],q:'วันละ 3 ครั้ง',a:[72,156],k:'D',s:['at']},
{id:'dom',c:12,d:'Domperidone',i:'คลื่นไส้ อาเจียน ก่อนอาหาร',t:'dose',lo:.2,hi:.25,q:'วันละ 3 ครั้ง',cd:10,k:'D',s:['at','py'],m:['em','gv'],o:[ml(5)],w:a=>'เอกสารเดิมให้ถึง 0.4 มก./กก./ครั้ง หน้านี้จำกัดที่ 0.25 ตาม EMA ใช้ไม่เกิน 7 วัน เลี่ยงในโรคหัวใจหรือร่วมกับยาที่ทำให้ QT ยาว'+(a<144?' สหราชอาณาจักรไม่ให้ใช้ในอายุต่ำกว่า 12 ปีตั้งแต่ปี 2019 เพราะไม่ได้ผล':'')},
{id:'hyo',c:12,d:'Hyoscine-N-butylbromide',i:'ปวดเกร็งท้อง',t:'fix',x:a=>a<12?[2.5,2.5]:a<48?[5,5]:a<84?[5,10]:[10,20],q:'วันละ 3 ครั้ง',a:[6,216],k:'D',s:['at','py'],o:[ml(5),tb(10)],w:'ขนาดอายุต่ำกว่า 1 ปีมาจาก pyh.moph.go.th ซึ่งไม่ระบุอายุต่ำสุด หน้านี้จำกัดที่ 6 เดือนขึ้นไป แยกภาวะลำไส้อุดตันและภาวะทางศัลยกรรมก่อนให้ยา'},
{id:'sim',c:12,d:'Simethicone',i:'ท้องอืด',t:'fix',u:'cc',st:'หยด 40 มก./0.6 มล.',tp:0,x:a=>a<24?[.3,.3]:[.6,.6],q:'วันละ 3-4 ครั้ง',a:[1,156],k:'D',s:['at','py']},
{id:'alu',c:12,d:'Alum milk',i:'ลดกรด หลังอาหารและก่อนนอน',t:'fix',u:'cc',st:'ยาน้ำแขวนตะกอนตามฉลาก',x:()=>[5,15],q:'วันละ 3-4 ครั้ง',a:[24,216],k:'D',s:['at'],f:'r',w:'เอกสารไม่ระบุอายุ หน้านี้จำกัดที่ 2 ปีขึ้นไป'},
{id:'mom',c:12,d:'Milk of magnesia',i:'ท้องผูก',t:'fix',u:'cc',st:'400 มก./5 มล.',x:(a,w)=>a<24?[.5*w,.5*w]:a<72?[5,15]:a<144?[15,30]:[30,60],q:'รวมต่อวัน ให้ครั้งเดียวหรือแบ่งให้',a:[6,216],k:'D',s:['at','py'],f:'r',w:'ห้ามใช้เมื่อสงสัยลำไส้อุดตัน เอกสารให้ในทารกได้ แต่หน้านี้จำกัดที่ 6 เดือนขึ้นไปเพราะเสี่ยงแมกนีเซียมในเลือดสูง'},
{id:'moa',c:12,d:'Milk of magnesia',i:'ลดกรด',t:'fix',u:'cc',st:'400 มก./5 มล.',x:()=>[2.5,5],q:'เมื่อมีอาการ ไม่เกินวันละ 4 ครั้ง',a:[24,144],k:'D',s:['at'],f:'r',w:'เอกสารไม่ระบุอายุ หน้านี้จำกัดที่ 2-11 ปี'},
{id:'kao',c:12,d:'Kaopectin',i:'ท้องเสีย',t:'fix',u:'cc',st:'ตามฉลาก',x:()=>[5,15],q:'วันละ 3-4 ครั้ง',a:[24,216],k:'D',s:['at'],w:'ไม่ใช่การรักษาหลักของท้องร่วงเฉียบพลัน ให้ ORS และ zinc ก่อน เอกสารไม่ระบุอายุ หน้านี้จำกัดที่ 2 ปีขึ้นไป'},
{id:'car',c:12,d:'Mixt. Carminative',i:'ท้องอืด อายุ 1-5 ปี',t:'fix',u:'cc',st:'ตามฉลาก',x:()=>[5,5],q:'วันละ 3-4 ครั้ง',a:[12,72],k:'D',s:['py'],w:'บางสูตรมีแอลกอฮอล์ ตรวจฉลากก่อนใช้ในเด็กเล็ก'},
{id:'cec',c:13,d:'Cefaclor',i:'กิน ติดเชื้อแบคทีเรีย',t:'day',lo:20,hi:40,n:[3],cy:1000,k:'D',s:['at'],m:['ce'],o:[ml(125),ml(250),tb(250)],f:'rc'},
{id:'pnv',c:13,d:'Penicillin V',i:'กินก่อนอาหาร',t:'day',lo:25,hi:50,n:[4],cy:2000,k:'D',s:['at'],m:['pd'],o:[ml(125),tb(250)],f:'rp'},
{id:'dcx',c:13,d:'Dicloxacillin',i:'กินก่อนอาหาร ติดเชื้อผิวหนัง',t:'day',lo:12.5,hi:25,n:[4],cd:250,k:'D',s:['at'],o:[ml(62.5),tb(250)],f:'p',w:'ตาราง pyh.moph.go.th ใช้ 25-50 มก./กก./วัน'},
{id:'rox',c:13,d:'Roxithromycin',i:'กินก่อนอาหาร 5-10 วัน',t:'dose',lo:2.5,hi:4,q:'วันละ 2 ครั้ง',cd:150,k:'B',s:['nd'],o:[tb(150)],w:(a,w)=>'ใช้ขนาดจากเอกสารกำกับยาของ อย. แทนเอกสารปี 2552 ซึ่งให้ถึง 5 มก./กก./ครั้ง ส่วนตาราง pyh.moph.go.th จำกัด 150 มก./วัน'+(w<40?' ยาเม็ด 150 มก. ไม่แนะนำเมื่อหนักต่ำกว่า 40 กก.':'')},
{id:'tet',c:13,d:'Tetracycline',i:'กิน อายุ 8 ปีขึ้นไป',t:'day',lo:25,hi:50,n:[4,3],cd:500,a:[96,216],k:'D',s:['at'],m:['tc'],o:[tb(250),tb(500)],f:'r',w:'กินห่างจากนมและยาลดกรด'},
{id:'mbp',c:14,d:'Mebendazole',i:'พยาธิเข็มหมุด',t:'fix',x:()=>[100,100],q:'ครั้งเดียว',a:[12,216],k:'D',s:['at'],o:[ml(100),tb(100)],w:MB},
{id:'mbr',c:14,d:'Mebendazole',i:'พยาธิไส้เดือน ปากขอ แส้ม้า เส้นด้าย',t:'fix',x:()=>[100,100],q:'วันละ 2 ครั้ง นาน 3 วัน',a:[12,216],k:'D',s:['at'],o:[ml(100),tb(100)],w:MB},
{id:'nys',c:14,d:'Nystatin',i:'เชื้อราในปาก ทารกอายุต่ำกว่า 1 ปี',t:'fix',u:'cc',st:'100,000 ยูนิต/มล.',tp:0,x:()=>[2,2],q:'วันละ 4 ครั้ง',a:[1,12],k:'D',s:['at'],w:'แบ่งป้ายกระพุ้งแก้มทั้งสองข้าง'},
{id:'fep',c:15,d:'ธาตุเหล็ก ป้องกัน',i:'คิดจาก elemental iron',t:'day',lo:1,hi:2,n:[1],cy:30,k:'D',s:['at'],m:['ri'],o:FE,w:'ตาราง pyh.moph.go.th ใช้ 2-3 มก./กก./วันสำหรับการเสริม ส่วน RCH จำกัดไม่เกิน 30 มก./วัน '+TH},
{id:'fem',c:15,d:'ธาตุเหล็ก รักษา',i:'โลหิตจางจากขาดธาตุเหล็กเล็กน้อยถึงปานกลาง',t:'day',lo:3,hi:3,n:[1,2],k:'D',s:['at'],o:FE,w:TH},
{id:'fes',c:15,d:'ธาตุเหล็ก รักษา',i:'โลหิตจางจากขาดธาตุเหล็กรุนแรง (pyh ใช้กับทุกระดับ)',t:'day',lo:4,hi:6,n:[3,2],wm:30,k:'D',s:['at','py'],o:FE,w:TH},
{id:'mvt',c:15,d:'วิตามินรวม',i:'ยาน้ำ',t:'fix',u:'cc',st:'ตามฉลาก',x:a=>a<84?[5,5]:[5,10],q:'วันละ 1 ครั้ง',a:[12,216],k:'D',s:['at','py']},
{id:'nsd',c:11,d:'น้ำเกลือ 0.9% หยดจมูก',i:'ทารกและเด็กเล็ก มีน้ำมูกหรือคัดจมูก',t:'fix',u:'หยด/ข้าง',x:()=>[1,2],q:'วันละ 2–3 ครั้ง ก่อนมื้ออาหาร',a:[1,72],k:'B',s:['bc'],w:'หยดขณะเด็กนอนหงาย แล้วดูดน้ำมูกออก เอกสารใช้คำว่าเด็กเล็กโดยไม่ระบุอายุ หน้านี้จำกัดที่ต่ำกว่า 6 ปี ใช้ 0.9% สำหรับจมูกเท่านั้น'},
{id:'nsi',c:11,d:'น้ำเกลือ 0.9% ล้างจมูก',i:'อายุ 1 ปีขึ้นไป มีน้ำมูกหรือคัดจมูก',t:'fix',u:'มล./ข้าง',x:a=>a<72?[.5,1]:[5,5],q:'ทำซ้ำจนใส อย่างน้อยวันละ 2 ครั้ง',a:[12,216],k:'B',s:['nk'],w:'ปริมาณเท่าที่เด็กทนได้ ล้างก่อนอาหารหรือหลังอาหารอย่างน้อย 2 ชม. ห้ามอุดรูจมูกอีกข้างเพราะเสี่ยงแก้วหูทะลุ น้ำเกลือที่เหลือให้ทิ้ง'}
];
const val=(v,a)=>typeof v=='function'?v(a):v;
// คืนค่า {lo,hi,n,cap,stop}: ขนาดต่อครั้งหลังใช้เพดาน
function calc(r,a,w,n=r.n?.[0]){
  if(a<1)return{stop:'ไม่คำนวณสำหรับทารกอายุต่ำกว่า 1 เดือน'};
  const[g,h]=r.a||[1,216];
  if(a<g||a>=h)return{stop:'อายุอยู่นอกช่วงที่แหล่งอ้างอิงของรายการนี้ครอบคลุม'};
  if(r.t=='fix'){const[l,k]=r.x(a,w);return{lo:l,hi:k}}
  const cd=val(r.cd,a),cy=val(r.cy,a);
  if(cd==null&&cy==null&&w>(r.wm??40))return{stop:'หนักเกิน '+(r.wm??40)+' กก. และไม่พบเพดานขนาดยา ให้ใช้ขนาดผู้ใหญ่ตามเอกสารกำกับยา'};
  const d=r.t=='day'?n:1,lim=Math.min(cd??Infinity,(cy??Infinity)/d),z=x=>Math.min(x*w/d,lim);
  return{lo:z(r.lo),hi:z(r.hi),lim,cap:r.hi*w/d>lim+1e-9}}
// ยาน้ำชนิดกิน: ป้าย "/5 มล." หรือ oseltamivir, ไม่นับยาหยด
const oral=(r,o)=>!!o&&o[2]=='มล.'&&(o[0].includes('/5 มล.')||r.id=='ose');
// เลือกความแรงเริ่มต้น: ยาน้ำตัวแรกที่ตวงไม่เกิน 10 cc
function pick(r,lo){const l=(r.o||[]).map((o,i)=>i).filter(i=>oral(r,r.o[i]));return l.find(i=>lo/r.o[i][1]<=10)??l.at(-1)??0}
// 1 ช้อนชา = 5 cc ปัดเป็นทีละ 1/4 ช้อน ต้องต่างจากขนาดที่เลือกไม่เกิน 10% หรืออยู่ในช่วงขนาดยา และไม่เกินขนาดสูงสุดเสมอ
function tsp(dose,conc,lo,hi){const s=1.25*conc,x=dose/s;let b=0;
  for(const q of[Math.floor(x+1e-6),Math.ceil(x-1e-6)]){const d=q*s;if(q>0&&d<=hi*1.0001&&(Math.abs(d/dose-1)<=.1||d>=lo*.9999)&&(!b||Math.abs(q-x)<Math.abs(b-x)))b=q}
  if(!b)return'';const w=Math.floor(b/4),t=(w||'')+['','¼','½','¾'][b%4],cc=b*1.25;
  return Math.abs(b-x)<.02?t+' ช้อนชา':`ประมาณ ${t} ช้อนชา (${cc} cc)`}
// รายการที่แพทย์หรือเภสัชกรตรวจแล้วเท่านั้น รูปแบบ id:{by:'ชื่อผู้ตรวจ',on:'วันที่'} รายการที่ไม่อยู่ในนี้คัดลอกคำสั่งยาไม่ได้
const VALID={};
globalThis.PD={D,S,C,TG,val,calc,pick,tsp,oral,VALID};
}
