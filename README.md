# 🌐 Checksum Error Detection System

A web-based GUI application demonstrating checksum error detection technique using the 1's complement method for Computer Networks course.

## 🎯 Project Overview

This project implements a complete sender-receiver simulation for checksum-based error detection in data transmission. It provides an interactive, educational interface to understand how checksum works in computer networks.

## ✨ Features

- ✅ **Sender Side Implementation** - Generate checksum using 1's complement method
- ✅ **Receiver Side Implementation** - Verify data and detect errors
- ✅ **Error Simulation** - Introduce bit errors to demonstrate detection
- ✅ **Interactive GUI** - Step-by-step visualization of the process
- ✅ **Educational Content** - Algorithm explanation and complexity analysis
- ✅ **Modern Design** - Premium dark theme with smooth animations
- ✅ **Responsive Layout** - Works on desktop and mobile devices

## 🚀 Quick Start

### Option 1: Direct Open
Simply open `index.html` in any modern web browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📖 How to Use

### Step 1: Enter Binary Data
- Input 8-bit binary segments separated by spaces
- Example: `10101010 11001100 01010101`
- Click **Generate Checksum**

### Step 2: View Sender Results
- See the original data
- View the sum calculation
- Check the generated checksum
- See data ready for transmission

### Step 3: Introduce Error (Optional)
- Click **Introduce Error** to flip a random bit
- See which bit was corrupted
- Compare original vs corrupted data

### Step 4: Verify at Receiver
- Click **Verify Data at Receiver**
- See the verification process
- Check if error is detected (✅ or ❌)

### Step 5: Reset
- Click **Reset All** to start over with new data

## 🔬 Algorithm Details

### Sender Side
1. Divide data into k segments of 8 bits each
2. Add all segments using binary addition
3. Wrap around any carry bits
4. Calculate 1's complement to get checksum
5. Append checksum to data for transmission

### Receiver Side
1. Receive data with checksum
2. Add all data segments including checksum
3. Wrap around any carry bits
4. Calculate 1's complement of the sum
5. If result is all zeros → No Error
6. If result has any 1s → Error Detected

## 📊 Complexity Analysis

- **Time Complexity:** O(k × n)
  - k = number of segments
  - n = bits per segment (8)
  - Simplifies to O(k) for fixed 8-bit segments

- **Space Complexity:** O(k × n)
  - Storage for data segments and checksum
  - Simplifies to O(k) for fixed 8-bit segments

## 🛠️ Technology Stack

- **HTML5** - Structure and semantics
- **CSS3** - Styling, animations, and responsive design
- **JavaScript (Vanilla)** - Core logic and interactivity
- **No external libraries or frameworks**

## 📁 File Structure

```
CN/
├── index.html                  # Main HTML file
├── style.css                   # Styling and animations
├── script.js                   # Core checksum logic
├── PROJECT_DOCUMENTATION.md    # Detailed documentation
└── README.md                   # This file
```

## 🎓 Educational Value

This project is designed for:
- Understanding error detection in computer networks
- Learning the 1's complement checksum method
- Visualizing sender-receiver communication
- Preparing for viva and presentations
- Understanding algorithm complexity

## 📝 Example Test Cases

### Test Case 1: No Error
**Input:** `10101010 11001100 01010101`
**Expected:** No error detected ✅

### Test Case 2: With Error
**Input:** `10101010 11001100 01010101`
**Action:** Introduce error
**Expected:** Error detected ❌

### Test Case 3: Single Segment
**Input:** `11111111`
**Expected:** Checksum = `00000000`, No error ✅

### Test Case 4: All Zeros
**Input:** `00000000 00000000`
**Expected:** Checksum = `11111111`, No error ✅

## 🎯 Learning Outcomes

After using this project, you will understand:
1. How checksum error detection works
2. The 1's complement method
3. Binary addition with carry wrap-around
4. Sender and receiver side processes
5. Limitations of checksum technique
6. Time and space complexity analysis

## 🔍 Viva Preparation

The `PROJECT_DOCUMENTATION.md` file includes:
- 10+ common viva questions with detailed answers
- Algorithm explanation with examples
- Complexity analysis
- Real-world applications
- Comparison with other techniques

## 🌟 Key Highlights

- **No Dependencies** - Pure HTML/CSS/JavaScript
- **Well Commented** - Easy to understand code
- **Educational Focus** - Perfect for college projects
- **Modern UI** - Premium design with animations
- **Fully Responsive** - Works on all devices
- **Interactive** - Hands-on learning experience

## 📚 References

1. Computer Networks by Andrew S. Tanenbaum
2. Data Communications and Networking by Behrouz A. Forouzan
3. RFC 1071 - Computing the Internet Checksum
4. Computer Networking: A Top-Down Approach by Kurose and Ross

## 🤝 Contributing

This is an educational project. Feel free to:
- Suggest improvements
- Report bugs
- Add new features
- Enhance documentation

## 📄 License

Created for educational purposes as part of Computer Networks (CN) course.

## 👨‍💻 Author

**Student Project**
- Semester: 5
- Subject: Computer Networks (CN)
- Year: 2026

---

## 🎨 Screenshots

### Sender Side
![Sender Interface](screenshot-sender.png)

### Error Simulation
![Error Introduction](screenshot-error.png)

### Receiver Side
![Receiver Verification](screenshot-receiver.png)

---

**Made with ❤️ for Computer Networks Course**

*Last Updated: February 2026*
