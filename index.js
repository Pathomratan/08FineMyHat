
// ขั้นตอนที่ 1: นำเข้า Module และกำหนดค่าเริ่มต้น นำเข้า prompt-sync เพื่อรับคำสั่งจากผู้ใช้
const prompt = require('prompt-sync')();

// กำหนดตัวอักษรที่ใช้ในเกม
const CHARACTER = '🐒';      // ตัวละครของผู้เล่น
const HAT = '🍌';             // กล้วยที่ต้องหา
const HOLE = '🕳️';            // หลุมที่ต้องหลีกเลี่ยง
const FIELD = '░';           // พื้นที่ว่างของสนาม
const VERTICAL = '|';        // เส้นแนวตั้ง
const HORIZONTAL = '─';      // เส้นแนวนอน

// ขั้นตอนที่ 2: สร้าง Class Field (โครงสร้างเกม)
class Field {
  constructor(fieldArray, playerLocationX, playerLocationY) { // Constructor: เมื่อสร้างอ็อบเจกต์ Field ให้กำหนดค่าเริ่มต้น
    this.field = fieldArray; // fieldArray คือแผนที่เกม (2D array)
    this.playerLocationX = playerLocationX; // ตำแหน่งของผู้เล่น X (แนวนอน) Y (แนวตั้ง)
    this.playerLocationY = playerLocationY;
  }

  // ขั้นตอนที่ 3: สร้างเมธอด print() - แสดงแผนที่
  print() {
    for (let i = 0; i < this.field.length; i++) { // วนลูปแต่ละแถว (Y axis)
      let row = '';
      for (let j = 0; j < this.field[i].length; j++) { // วนลูปแต่ละคอลัมน์ (X axis)
        if (i === this.playerLocationY && j === this.playerLocationX) { // ถ้าตำแหน่งนี้เป็นตำแหน่งของผู้เล่น ให้แสดง CHARACTER
          row += CHARACTER;
        } else {
          row += this.field[i][j]; // ถ้าไม่ใช่ให้แสดงสิ่งที่อยู่ในแผนที่
        }
      }
      console.log(row); // แสดงแต่ละแถว
    }
  }

  // ขั้นตอนที่ 4: สร้างเมธอด getFieldValueAt(x, y) - ดึงค่าจากตำแหน่ง
  getFieldValueAt(x, y) { // ฟังก์ชันนี้ช่วยให้เรารู้ว่ามีอะไรอยู่ที่ตำแหน่ง x, y
    return this.field[y][x];
  }

  // ขั้นตอนที่ 5: สร้างเมธอด goUp() - เดินขึ้น
  goUp() { // ทำให้ Y ลดลง 1 (ขึ้นแถวบนสุด)
    this.playerLocationY--; // ลดตำแหน่ง Y ลง 1
  }

  // สร้างเมธอด goDown() - เดินลง
  goDown() { // ทำให้ Y เพิ่มขึ้น 1 (ลงแถวล่าง)
    this.playerLocationY++; // เพิ่มตำแหน่ง Y ขึ้น 1
  }

  // สร้างเมธอด goLeft() - เดินซ้าย
  goLeft() { // ทำให้ X ลดลง 1 (ไปซ้าย)
    this.playerLocationX--; // ลดตำแหน่ง X ลง 1
  }

  // สร้างเมธอด goRight() - เดินขวา
  goRight() { // ทำให้ X เพิ่มขึ้น 1 (ไปขวา)
    this.playerLocationX++; // เพิ่มตำแหน่ง X ขึ้น 1
  }

  // ขั้นตอนที่ 6: สร้างเมธอด isOutOfBounds() - เช็คไม่ให้ออกนอกแผนที่
  isOutOfBounds() { // ตรวจสอบว่าผู้เล่นอยู่นอกขอบเขตหรือไม่ // ตรวจสอบว่า Y นอกขอบเขตสูง (ลบ) หรือต่ำ (เกินเขต)
    if (this.playerLocationY < 0 || this.playerLocationY >= this.field.length) {
      return true;
    }
    // ตรวจสอบว่า X นอกขอบเขตซ้าย (ลบ) หรือขวา (เกินเขต)
    if (this.playerLocationX < 0 || this.playerLocationX >= this.field[0].length) {
      return true;
    }
    // ถ้าอยู่ในขอบเขต ให้ return false
    return false;
  }

  // ขั้นตอนที่ 7: สร้างเมธอด play() - วงลูปเล่นเกม
  play() {
    while (true) { // วนลูปตราบใดที่เกมยังไม่จบ
      // 1. แสดงแผนที่และตำแหน่งปัจจุบัน
      console.clear();
      this.print();
      console.log('\n⬆️  W: ขึ้น  ⬇️  S: ลง  ⬅️  A: ซ้าย  ➡️  D: ขวา  🚪 Q: ออก');
      console.log(`ตำแหน่ง: X=${this.playerLocationX}, Y=${this.playerLocationY}`);

      // 2. รับคำสั่งจากผู้เล่น
      const input = prompt('เลือกทิศทาง: ').toLowerCase();

      // 3. ตัวแปรสำหรับจำตำแหน่งเดิม (เผื่อต้องกลับไป)
      const previousLocationX = this.playerLocationX;
      const previousLocationY = this.playerLocationY;

      // 4. ประมวลผลคำสั่ง
      if (input === 'w') {
        this.goUp();
      } else if (input === 's') {
        this.goDown();
      } else if (input === 'a') {
        this.goLeft();
      } else if (input === 'd') {
        this.goRight();
      } else if (input === 'q') {
        console.log('🏃 คุณออกจากเกม!');
        break;
      } else {
        console.log('❌ คำสั่งไม่ถูก กรุณากด W, S, A, D หรือ Q');
        continue; // ข้ามไปรอบถัดไป
      }

      // 5. ตรวจสอบว่าออกนอกแผนที่หรือไม่
      if (this.isOutOfBounds()) {
        console.log('💥 ออกนอกแผนที่! คุณแพ้! กรุณาเล่นไหม');
        break;
      }

      // 6. ตรวจสอบว่าตกลงหลุมหรือไม่
      if (this.getFieldValueAt(this.playerLocationX, this.playerLocationY) === HOLE) {
        console.log('🕳️  ตกลงหลุม! คุณแพ้!');
        break;
      }

      // 7. ตรวจสอบว่าเจอBananaแล้วหรือยัง
      if (this.getFieldValueAt(this.playerLocationX, this.playerLocationY) === HAT) {
        console.log('✨ คุณเจอBananaแล้ว! คุณชนะ! ✨');
        this.print(); // แสดงแผนที่ครั้งสุดท้าย
        break;
      }
    }
  }
}


// ขั้นตอนที่ 8: สร้างฟังก์ชัน generateField() - สร้างแผนที่สุ่ม
function generateField(width, height, percentOfHoles) {
  // 1. สร้าง 2D array (แผนที่) ที่เต็มไปด้วย FIELD ('░')
  const field = [];
  
  // วนลูปสร้างแต่ละแถว
  for (let i = 0; i < height; i++) {
    // สร้างแถวใหม่ที่เต็มไปด้วย '░'
    const row = [];
    for (let j = 0; j < width; j++) {
      row.push(FIELD);
    }
    field.push(row);
  }

  // 2. คำนวณจำนวนหลุม = (เปอร์เซ็นต์ / 100) * (ทุกเซลล์)
  const numberOfHoles = Math.floor((percentOfHoles / 100) * (width * height));

  // 3. วางหลุมแบบสุ่ม
  let placedHoles = 0;
  while (placedHoles < numberOfHoles) {
    // สุ่มตำแหน่ง X และ Y
    const randomX = Math.floor(Math.random() * width);
    const randomY = Math.floor(Math.random() * height);

    // ถ้าตำแหน่งนี้ยังว่าง ให้วางหลุม
    if (field[randomY][randomX] === FIELD) {
      field[randomY][randomX] = HOLE;
      placedHoles++;
    }
  }

  // 4. วางBanana (^) ที่ตำแหน่งสุ่ม
  while (true) {
    const randomX = Math.floor(Math.random() * width);
    const randomY = Math.floor(Math.random() * height);

    // ถ้าเจอพื้นที่ว่าง ให้วางBanana
    if (field[randomY][randomX] === FIELD) {
      field[randomY][randomX] = HAT;
      break;
    }
  }

  // 5. ส่งคืนแผนที่ที่สร้างแล้ว
  return field;
}

// ============================================
// ขั้นตอนที่ 12: สร้างฟังก์ชัน main() - เริ่มต้นเกม
// ============================================
// ฟังก์ชัน validateNumber - ตรวจสอบว่าเป็นตัวเลขและมากกว่า 0 หรือไม่
function validateNumber(value, min = 1, max = null) {
  const num = parseInt(value);
  if (isNaN(num)) return false;
  if (num < min) return false;
  if (max !== null && num > max) return false;
  return true;
}

function main() {
  console.clear();
  console.log('🎮 ยินดีต้อนรับเข้าสู่เกม Find Your Banana!');
  console.log('📋 ตัวอักษร:');
  console.log(`  🐒 = ตัวคุณ`);
  console.log(`  🍌 = Banana (เป้าหมาย)`);
  console.log(`  🕳️ = หลุม (อันตราย)`);
  console.log(`  ░ = พื้นที่ว่าง`);

  // รับความกว้างของแผนที่ (ต้องเป็นตัวเลข > 0)
  console.log('\n🔧 ตั้งค่าเกม:');
  let width = 8;
  let validWidth = false;
  while (!validWidth) {
    const widthInput = prompt('ความกว้างของแผนที่ (แนะนำ: 8(Default = Enter)) [ต้องเป็นตัวเลข > 0]: ');
    if (widthInput === '') {
      width = 8;
      validWidth = true;
    } else if (validateNumber(widthInput, 1)) {
      width = parseInt(widthInput);
      validWidth = true;
    } else {
      console.log('❌ ข้อมูลผิด! กรุณาใส่ตัวเลขที่มากกว่า 0 (เช่น 5, 10, 20)');
    }
  }

  // รับความสูงของแผนที่ (ต้องเป็นตัวเลข > 0)
  let height = 8;
  let validHeight = false;
  while (!validHeight) {
    const heightInput = prompt('ความสูงของแผนที่ (แนะนำ: 8(Default = Enter)) [ต้องเป็นตัวเลข > 0]: ');
    if (heightInput === '') {
      height = 8;
      validHeight = true;
    } else if (validateNumber(heightInput, 1)) {
      height = parseInt(heightInput);
      validHeight = true;
    } else {
      console.log('❌ ข้อมูลผิด! กรุณาใส่ตัวเลขที่มากกว่า 0 (เช่น 5, 10, 20)');
    }
  }

  // รับเปอร์เซ็นต์หลุม (ต้องเป็นตัวเลข 0-100)
  let percentOfHoles = 30;
  let validPercent = false;
  while (!validPercent) {
    const percentInput = prompt('เปอร์เซ็นต์หลุม (แนะนำ: 30(Default = Enter)) [ต้องเป็นตัวเลข 0-100]: ');
    if (percentInput === '') {
      percentOfHoles = 30;
      validPercent = true;
    } else if (validateNumber(percentInput, 0, 100)) {
      percentOfHoles = parseInt(percentInput);
      validPercent = true;
    } else {
      console.log('❌ ข้อมูลผิด! กรุณาใส่เปอร์เซ็นต์ระหว่าง 0-100 (เช่น 20, 30, 50)');
    }
  }

  // 1. สร้างแผนที่สุ่มใหม่
  const generatedField = generateField(width, height, percentOfHoles);

  // 2. สร้างอ็อบเจกต์ Field โดยเริ่มต้นผู้เล่นที่ตำแหน่ง (0, 0)
  const game = new Field(generatedField, 0, 0);

  // 3. เริ่มเล่นเกม
  game.play();
}

// ขั้นตอนที่ 13: รันโปรแกรม
// เรียกฟังก์ชัน main() เพื่อเริ่มต้นเกม
main();
