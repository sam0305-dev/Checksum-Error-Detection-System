# Algorithm Flowcharts and Pseudocode

## 📊 Sender Side Flowchart

```
START
  |
  v
[Input Binary Data]
  |
  v
[Validate Input]
  |
  +---> Is Valid? --NO--> [Show Error Message] --> END
  |
 YES
  |
  v
[Split into 8-bit Segments]
  |
  v
[Initialize Sum = First Segment]
  |
  v
[For each remaining segment]
  |
  v
[Add segment to Sum]
  |
  v
[Wrap around carry if any]
  |
  v
[All segments added?] --NO--> [Continue Loop]
  |
 YES
  |
  v
[Calculate 1's Complement of Sum]
  |
  v
[Checksum = 1's Complement]
  |
  v
[Append Checksum to Data]
  |
  v
[Display Results]
  |
  v
[Enable Error & Verify Buttons]
  |
  v
END
```

---

## 📊 Receiver Side Flowchart

```
START
  |
  v
[Receive Data + Checksum]
  |
  v
[Separate Data and Checksum]
  |
  v
[Initialize Sum = First Segment]
  |
  v
[For each data segment]
  |
  v
[Add segment to Sum]
  |
  v
[Wrap around carry if any]
  |
  v
[All segments added?] --NO--> [Continue Loop]
  |
 YES
  |
  v
[Add Checksum to Sum]
  |
  v
[Wrap around carry if any]
  |
  v
[Calculate 1's Complement of Sum]
  |
  v
[Is Result = 00000000?]
  |
  +--YES--> [Display "NO ERROR DETECTED"] --> END
  |
  +--NO---> [Display "ERROR DETECTED"] --> END
```

---

## 📊 Error Introduction Flowchart

```
START
  |
  v
[Check if Checksum Generated]
  |
  +---> Not Generated? --YES--> [Show Error] --> END
  |
  NO
  |
  v
[Select Random Segment Index]
  |
  v
[Select Random Bit Position]
  |
  v
[Copy Transmitted Data]
  |
  v
[Flip Selected Bit]
  |
  v
[Store Corrupted Data]
  |
  v
[Display Error Details]
  |
  v
[Mark Error as Introduced]
  |
  v
END
```

---

## 💻 Pseudocode

### Sender Side Algorithm

```
FUNCTION generateChecksum(binaryData):
    // Input: Array of 8-bit binary strings
    // Output: Checksum value
    
    // Step 1: Validate input
    FOR each segment IN binaryData:
        IF segment is not valid binary:
            RETURN error
        IF segment length != 8:
            RETURN error
    
    // Step 2: Calculate sum
    sum = binaryData[0]
    FOR i = 1 TO length(binaryData) - 1:
        sum = addBinary(sum, binaryData[i])
        sum = wrapAround(sum, 8)
    
    // Step 3: Calculate checksum
    checksum = onesComplement(sum)
    
    // Step 4: Prepare transmission
    transmitData = binaryData + [checksum]
    
    RETURN checksum, transmitData
END FUNCTION


FUNCTION addBinary(bin1, bin2):
    // Input: Two binary strings
    // Output: Sum as binary string
    
    maxLen = max(length(bin1), length(bin2))
    bin1 = padLeft(bin1, maxLen, '0')
    bin2 = padLeft(bin2, maxLen, '0')
    
    result = ""
    carry = 0
    
    FOR i = maxLen - 1 DOWN TO 0:
        bit1 = bin1[i]
        bit2 = bin2[i]
        sum = bit1 + bit2 + carry
        
        result = (sum MOD 2) + result
        carry = sum / 2
    
    IF carry > 0:
        result = carry + result
    
    RETURN result
END FUNCTION


FUNCTION onesComplement(binary):
    // Input: Binary string
    // Output: 1's complement
    
    result = ""
    FOR each bit IN binary:
        IF bit == '0':
            result = result + '1'
        ELSE:
            result = result + '0'
    
    RETURN result
END FUNCTION


FUNCTION wrapAround(binary, n):
    // Input: Binary string, desired bit length
    // Output: n-bit binary with carry wrapped
    
    WHILE length(binary) > n:
        carry = substring(binary, 0, length(binary) - n)
        main = substring(binary, length(binary) - n)
        binary = addBinary(main, carry)
    
    RETURN padLeft(binary, n, '0')
END FUNCTION
```

### Receiver Side Algorithm

```
FUNCTION verifyChecksum(receivedData):
    // Input: Array of binary strings (data + checksum)
    // Output: Boolean (error detected or not)
    
    // Step 1: Separate data and checksum
    checksum = receivedData[last]
    dataSegments = receivedData[0 to last-1]
    
    // Step 2: Calculate sum of all segments
    sum = dataSegments[0]
    FOR i = 1 TO length(dataSegments) - 1:
        sum = addBinary(sum, dataSegments[i])
        sum = wrapAround(sum, 8)
    
    // Step 3: Add checksum to sum
    sum = addBinary(sum, checksum)
    sum = wrapAround(sum, 8)
    
    // Step 4: Calculate 1's complement
    complement = onesComplement(sum)
    
    // Step 5: Check if all zeros
    IF complement == "00000000":
        RETURN "NO ERROR DETECTED"
    ELSE:
        RETURN "ERROR DETECTED"
END FUNCTION
```

### Error Introduction Algorithm

```
FUNCTION introduceError(transmittedData):
    // Input: Array of binary strings
    // Output: Corrupted data with one bit flipped
    
    // Step 1: Select random segment (excluding checksum)
    numSegments = length(transmittedData) - 1
    segmentIndex = random(0, numSegments - 1)
    
    // Step 2: Select random bit position
    bitPosition = random(0, 7)
    
    // Step 3: Copy data
    corruptedData = copy(transmittedData)
    
    // Step 4: Flip the bit
    segment = corruptedData[segmentIndex]
    IF segment[bitPosition] == '0':
        segment[bitPosition] = '1'
    ELSE:
        segment[bitPosition] = '0'
    
    corruptedData[segmentIndex] = segment
    
    RETURN corruptedData, segmentIndex, bitPosition
END FUNCTION
```

---

## 📐 Mathematical Representation

### Binary Addition with Carry Wrap-around

For two 8-bit numbers A and B:

```
A = a₇a₆a₅a₄a₃a₂a₁a₀
B = b₇b₆b₅b₄b₃b₂b₁b₀

Sum = A + B (binary addition)

If Sum > 11111111 (has carry):
    Carry = Sum[8]
    Sum = Sum[0:7] + Carry
```

### 1's Complement

For an 8-bit number N:

```
N = n₇n₆n₅n₄n₃n₂n₁n₀

1's Complement(N) = n̄₇n̄₆n̄₅n̄₄n̄₃n̄₂n̄₁n̄₀

Where n̄ᵢ = NOT(nᵢ) = {
    1 if nᵢ = 0
    0 if nᵢ = 1
}
```

### Checksum Calculation

For k segments S₁, S₂, ..., Sₖ:

```
Sum = S₁ ⊕ S₂ ⊕ ... ⊕ Sₖ (with wrap-around)

Checksum = 1's Complement(Sum)
```

Where ⊕ represents binary addition with carry wrap-around.

### Verification at Receiver

For received segments R₁, R₂, ..., Rₖ and checksum C:

```
Sum = R₁ ⊕ R₂ ⊕ ... ⊕ Rₖ ⊕ C

Result = 1's Complement(Sum)

If Result = 00000000:
    No Error
Else:
    Error Detected
```

---

## 🔢 Example Calculation

### Given Data:
```
Segment 1: 10101010
Segment 2: 11001100
Segment 3: 01010101
```

### Sender Side Calculation:

**Step 1:** Add Segment 1 and Segment 2
```
  10101010
+ 11001100
-----------
 101110110  (9 bits - has carry)
```

**Step 2:** Wrap around carry
```
  01110110  (8 bits)
+        1  (carry)
-----------
  01110111
```

**Step 3:** Add Segment 3
```
  01110111
+ 01010101
-----------
  11001100
```

**Step 4:** Calculate 1's Complement (Checksum)
```
Sum:      11001100
Checksum: 00110011  (flip all bits)
```

**Step 5:** Data to Transmit
```
10101010 11001100 01010101 00110011
```

### Receiver Side Calculation (No Error):

**Step 1:** Add all segments including checksum
```
  10101010
+ 11001100
-----------
 101110110

Wrap around:
  01110110
+        1
-----------
  01110111

Add Segment 3:
  01110111
+ 01010101
-----------
  11001100

Add Checksum:
  11001100
+ 00110011
-----------
  11111111
```

**Step 2:** Calculate 1's Complement
```
Sum:        11111111
Complement: 00000000  ✅ No Error!
```

### Receiver Side Calculation (With Error):

**Assume bit 0 of Segment 1 is flipped:**
```
Corrupted Segment 1: 10101011  (was 10101010)
```

**Step 1:** Add all segments
```
  10101011  (corrupted)
+ 11001100
-----------
 101111000

Wrap around:
  01111000
+        1
-----------
  01111001

Add Segment 3:
  01111001
+ 01010101
-----------
  11001110

Add Checksum:
  11001110
+ 00110011
-----------
 100000001

Wrap around:
  00000001
+        1
-----------
  00000010
```

**Step 2:** Calculate 1's Complement
```
Sum:        00000010
Complement: 11111101  ❌ Error Detected!
```

---

## ⏱️ Time Complexity Analysis

### Detailed Breakdown:

**addBinary(bin1, bin2):**
- Padding: O(1)
- Loop through bits: O(n)
- **Total: O(n)**

**onesComplement(binary):**
- Loop through bits: O(n)
- **Total: O(n)**

**wrapAround(binary, n):**
- Worst case: log(n) iterations
- Each iteration: O(n) for addBinary
- **Total: O(n log n)** worst case, **O(n)** average

**generateChecksum():**
- Validation: O(k)
- Loop k times: O(k)
  - Each iteration: addBinary O(n)
  - wrapAround: O(n)
- onesComplement: O(n)
- **Total: O(k × n)**

**verifyChecksum():**
- Similar to generateChecksum
- **Total: O(k × n)**

**Overall Time Complexity: O(k × n)**

For fixed n=8: **O(k)** - Linear with number of segments

---

## 💾 Space Complexity Analysis

**Variables stored:**
- originalBinaryData: O(k × n)
- checksum: O(n)
- transmittedData: O(k × n)
- corruptedData: O(k × n)
- Temporary variables: O(n)

**Overall Space Complexity: O(k × n)**

For fixed n=8: **O(k)** - Linear with number of segments

---

## 🎯 Key Observations

1. **Efficiency:** Linear time complexity makes it suitable for real-time applications
2. **Simplicity:** Easy to implement in hardware and software
3. **Limitations:** Cannot detect all error patterns (e.g., errors that cancel out)
4. **Trade-off:** Speed vs. error detection capability

---

*This document provides the algorithmic foundation for the Checksum Error Detection project.*
