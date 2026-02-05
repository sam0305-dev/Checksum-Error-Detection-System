/**
 * Checksum Error Detection - Computer Networks Project
 * Implementation of 1's Complement Checksum Algorithm
 */

// ===================================
// Global Variables & State
// ===================================
let originalBinaryData = [];
let checksum = '';
let transmittedData = [];
let calculationSteps = [];
let receiverCalculationSteps = [];
let corruptedData = [];
let flippedBits = [];
let processAnimationId = 0;

// ===================================
// DOM Elements
// ===================================
const binaryInput = document.getElementById('binaryInput');
const generateBtn = document.getElementById('generateBtn');
const showProcessBtn = document.getElementById('showProcessBtn');
const errorBtn = document.getElementById('errorBtn');
const clearErrorBtn = document.getElementById('clearErrorBtn');
const verifyBtn = document.getElementById('verifyBtn');
const resetBtn = document.getElementById('resetBtn');
const showReceiverProcessBtn = document.getElementById('showReceiverProcessBtn');

const senderOutput = document.getElementById('senderOutput');
const processSection = document.getElementById('processSection');
const processContainer = document.getElementById('processContainer');
const segmentsGrid = document.getElementById('segmentsGrid');
const errorOutput = document.getElementById('errorOutput');
const receiverOutput = document.getElementById('receiverOutput');
const receiverProcessSection = document.getElementById('receiverProcessSection');
const verificationResult = document.getElementById('verificationResult');

// ===================================
// Core Algorithm Functions
// ===================================

/** Validates binary string */
function isValidBinary(str) {
    return /^[01]+$/.test(str);
}

/** Binary addition without wrap-around */
function rawAddBinary(bin1, bin2) {
    const maxLen = Math.max(bin1.length, bin2.length);
    bin1 = bin1.padStart(maxLen, '0');
    bin2 = bin2.padStart(maxLen, '0');

    let result = '';
    let carry = 0;

    for (let i = maxLen - 1; i >= 0; i--) {
        const bit1 = parseInt(bin1[i]);
        const bit2 = parseInt(bin2[i]);
        const sum = bit1 + bit2 + carry;

        result = (sum % 2) + result;
        carry = Math.floor(sum / 2);
    }

    if (carry > 0) {
        result = carry.toString(2) + result;
    }

    return result;
}

/** 1's Complement (bit flip) */
function onesComplement(binary) {
    return binary.split('').map(bit => bit === '0' ? '1' : '0').join('');
}

/** Standard 1's complement addition with manual carry wrap-around */
function getWrapAroundStep(bin1, bin2) {
    let rawSum = rawAddBinary(bin1, bin2);
    let tempSum = rawSum;
    let carryWrapped = false;
    let carryBit = "";

    if (rawSum.length > 8) {
        carryBit = rawSum.substring(0, rawSum.length - 8);
        const main = rawSum.substring(rawSum.length - 8);
        tempSum = rawAddBinary(main, carryBit);
        // Sometimes a second wrap might be needed (e.g. 11111111 + 1)
        while (tempSum.length > 8) {
            const c = tempSum.substring(0, tempSum.length - 8);
            const m = tempSum.substring(tempSum.length - 8);
            tempSum = rawAddBinary(m, c);
        }
        carryWrapped = true;
    }

    return {
        rawResult: rawSum,
        finalResult: tempSum.padStart(8, '0'),
        carryBit: carryBit,
        carried: carryWrapped
    };
}

// ===================================
// Sender Side Logic
// ===================================

function generateChecksum() {
    const input = binaryInput.value.trim();
    if (!input) {
        alert('⚠️ Please enter binary data!');
        return;
    }

    const segments = input.split(/\s+/);
    for (let segment of segments) {
        if (!isValidBinary(segment) || segment.length !== 8) {
            alert(`⚠️ Each segment must be 8 bits binary. Found: "${segment}"`);
            return;
        }
    }

    stopAnimations();
    originalBinaryData = [...segments];
    calculationSteps = [];

    let currentSum = segments[0];
    for (let i = 1; i < segments.length; i++) {
        const res = getWrapAroundStep(currentSum, segments[i]);
        calculationSteps.push({
            op1: currentSum,
            op2: segments[i],
            ...res
        });
        currentSum = res.finalResult;
    }

    checksum = onesComplement(currentSum);
    transmittedData = [...originalBinaryData, checksum];
    corruptedData = [...transmittedData];
    flippedBits = [];

    document.getElementById('originalData').textContent = originalBinaryData.join(' ');
    document.getElementById('sumBinary').textContent = currentSum;
    document.getElementById('checksumValue').textContent = checksum;
    document.getElementById('transmitData').textContent = transmittedData.join(' ');

    senderOutput.classList.remove('hidden');
    generateBitGrid();

    showProcessBtn.disabled = false;
    errorBtn.disabled = false;
    clearErrorBtn.disabled = false;
    verifyBtn.disabled = false;

    resetReceiverView();
}

function renderAdditionProcess() {
    stopAnimations();
    const animationId = ++processAnimationId;

    processContainer.innerHTML = '';
    processSection.classList.remove('hidden');
    processSection.scrollIntoView({ behavior: 'smooth' });

    const originalText = showProcessBtn.innerHTML;
    showProcessBtn.disabled = true;
    showProcessBtn.innerHTML = '⏳ Processing...';

    calculationSteps.forEach((step, index) => {
        setTimeout(() => {
            if (animationId !== processAnimationId) return;

            const card = document.createElement('div');
            card.className = 'step-card';

            let wrapHtml = step.carried ? `<div class="wrap-around-step">🔄 Carry bit "${step.carryBit}" detected. Wrapping around.</div>` : '';

            card.innerHTML = `
                <div class="step-title">Step ${index + 1}: Adding Segment ${index + 2}</div>
                <div class="binary-addition-block">
                    <div class="addition-operand">${step.op1} (Sum)</div>
                    <div class="addition-operator">${step.op2} (Seg ${index + 2})</div>
                    <div class="addition-result">${step.rawResult}</div>
                </div>
                ${wrapHtml}
                ${step.carried ? `<div class="binary-addition-block" style="margin-top:5px"><div class="addition-result">Result: ${step.finalResult}</div></div>` : ''}
            `;
            processContainer.appendChild(card);
        }, index * 400);
    });

    setTimeout(() => {
        if (animationId !== processAnimationId) return;

        const card = document.createElement('div');
        card.className = 'step-card';
        card.style.borderLeftColor = 'var(--success-color)';
        card.innerHTML = `
            <div class="step-title">Final: 1's Complement</div>
            <div class="binary-addition-block">
                <div>Sum: ${calculationSteps[calculationSteps.length - 1].finalResult}</div>
                <div class="addition-result">Checksum: ${checksum}</div>
            </div>
        `;
        processContainer.appendChild(card);
        showProcessBtn.disabled = false;
        showProcessBtn.innerHTML = originalText;
    }, (calculationSteps.length * 400) + 400);
}

// ===================================
// Bit Grid & Error Manipulation
// ===================================

function generateBitGrid() {
    segmentsGrid.innerHTML = '';
    const allSegments = [...originalBinaryData, checksum];
    const names = [...originalBinaryData.map((_, i) => `Segment ${i + 1}`), "Checksum"];

    allSegments.forEach((seg, sIdx) => {
        const row = document.createElement('div');
        row.className = 'segment-row';

        const label = document.createElement('div');
        label.className = 'segment-label';
        label.textContent = names[sIdx];

        const bits = document.createElement('div');
        bits.className = 'bits-row';

        for (let bIdx = 0; bIdx < 8; bIdx++) {
            const bit = document.createElement('div');
            bit.className = 'bit-box';

            const isFlipped = flippedBits.some(f => f.sIdx === sIdx && f.bIdx === bIdx);
            bit.textContent = isFlipped ? (seg[bIdx] === '0' ? '1' : '0') : seg[bIdx];
            if (isFlipped) bit.classList.add('flipped');

            bit.onclick = () => toggleBit(sIdx, bIdx);
            bits.appendChild(bit);
        }

        row.appendChild(label);
        row.appendChild(bits);
        segmentsGrid.appendChild(row);
    });
}

function toggleBit(sIdx, bIdx) {
    const idx = flippedBits.findIndex(f => f.sIdx === sIdx && f.bIdx === bIdx);
    if (idx > -1) flippedBits.splice(idx, 1);
    else flippedBits.push({ sIdx, bIdx });

    corruptedData = [...transmittedData];
    flippedBits.forEach(f => {
        const seg = corruptedData[f.sIdx];
        const val = seg[f.bIdx] === '0' ? '1' : '0';
        corruptedData[f.sIdx] = seg.substring(0, f.bIdx) + val + seg.substring(f.bIdx + 1);
    });

    generateBitGrid();
    resetReceiverView();

    if (flippedBits.length > 0) {
        document.getElementById('beforeError').textContent = transmittedData.join(' ');
        document.getElementById('afterError').textContent = corruptedData.join(' ');
        document.getElementById('errorPosition').textContent = flippedBits.map(f => `S${f.sIdx + 1}:B${f.bIdx + 1}`).join(', ');
        errorOutput.classList.remove('hidden');
    } else {
        errorOutput.classList.add('hidden');
    }
}

function introduceRandomError() {
    if (transmittedData.length === 0) return;
    toggleBit(Math.floor(Math.random() * transmittedData.length), Math.floor(Math.random() * 8));
}

function clearErrors() {
    flippedBits = [];
    corruptedData = [...transmittedData];
    generateBitGrid();
    errorOutput.classList.add('hidden');
    resetReceiverView();
}

// ===================================
// Receiver Side Logic
// ===================================

function verifyData() {
    if (transmittedData.length === 0) return;
    stopAnimations();

    const data = [...corruptedData];
    const recChecksum = data[data.length - 1];
    const recSegments = data.slice(0, -1);

    receiverCalculationSteps = [];
    let currentSum = recSegments[0];

    // Add Segments
    for (let i = 1; i < recSegments.length; i++) {
        const res = getWrapAroundStep(currentSum, recSegments[i]);
        receiverCalculationSteps.push({
            op1: currentSum,
            op2: recSegments[i],
            label: `Segment ${i + 1}`,
            ...res
        });
        currentSum = res.finalResult;
    }

    // Add Received Checksum
    const resChecksum = getWrapAroundStep(currentSum, recChecksum);
    receiverCalculationSteps.push({
        op1: currentSum,
        op2: recChecksum,
        label: "Checksum",
        ...resChecksum
    });
    currentSum = resChecksum.finalResult;

    const complement = onesComplement(currentSum);
    const isSuccess = complement === '00000000';

    // Display result UI
    document.getElementById('receivedData').textContent = recSegments.join(' ');
    document.getElementById('receivedChecksum').textContent = recChecksum;
    document.getElementById('receiverSum').textContent = currentSum;
    document.getElementById('receiverComplement').textContent = complement;

    verificationResult.className = `verification-result ${isSuccess ? 'success' : 'error'}`;
    verificationResult.innerHTML = isSuccess
        ? `<div>✅ NO ERROR DETECTED</div><small>Final complement is all zeros.</small>`
        : `<div>❌ ERROR DETECTED</div><small>Final complement is NOT all zeros.</small>`;

    receiverOutput.classList.remove('hidden');
    showReceiverProcessBtn.disabled = false;
    receiverOutput.scrollIntoView({ behavior: 'smooth' });
}

function renderReceiverProcess() {
    stopAnimations();
    const animationId = ++processAnimationId;

    receiverProcessSection.innerHTML = '';
    receiverProcessSection.classList.remove('hidden');
    receiverProcessSection.scrollIntoView({ behavior: 'smooth' });

    const originalText = showReceiverProcessBtn.innerHTML;
    showReceiverProcessBtn.disabled = true;
    showReceiverProcessBtn.innerHTML = '⏳ Verifying...';

    receiverCalculationSteps.forEach((step, index) => {
        setTimeout(() => {
            if (animationId !== processAnimationId) return;

            const card = document.createElement('div');
            card.className = 'step-card';

            let wrapHtml = step.carried ? `<div class="wrap-around-step">🔄 Carry "${step.carryBit}" wrapped and added.</div>` : '';

            card.innerHTML = `
                <div class="step-title">Step ${index + 1}: Adding ${step.label}</div>
                <div class="binary-addition-block">
                    <div class="addition-operand">${step.op1} (Sum)</div>
                    <div class="addition-operator">${step.op2} (${step.label})</div>
                    <div class="addition-result">${step.rawResult}</div>
                </div>
                ${wrapHtml}
                ${step.carried ? `<div class="binary-addition-block" style="margin-top:5px"><div class="addition-result">Result: ${step.finalResult}</div></div>` : ''}
            `;
            receiverProcessSection.appendChild(card);
        }, index * 400);
    });

    setTimeout(() => {
        if (animationId !== processAnimationId) return;

        const lastStep = receiverCalculationSteps[receiverCalculationSteps.length - 1];
        const comp = onesComplement(lastStep.finalResult);

        const card = document.createElement('div');
        card.className = 'step-card';
        card.style.borderLeftColor = comp === '00000000' ? 'var(--success-color)' : 'var(--error-color)';
        card.innerHTML = `
            <div class="step-title">Final Verification</div>
            <div class="binary-addition-block">
                <div>Total Sum: ${lastStep.finalResult}</div>
                <div class="addition-result">1's Complement: ${comp}</div>
            </div>
            <p style="margin-top:10px; font-weight:bold;">
                ${comp === '00000000' ? '✅ Pass: Sum is valid.' : '❌ Fail: Sum is invalid.'}
            </p>
        `;
        receiverProcessSection.appendChild(card);
        showReceiverProcessBtn.disabled = false;
        showReceiverProcessBtn.innerHTML = originalText;
    }, (receiverCalculationSteps.length * 400) + 400);
}

// ===================================
// State Management Helpers
// ===================================

function stopAnimations() {
    processAnimationId++; // Invalidate pending timeouts
}

function resetReceiverView() {
    receiverOutput.classList.add('hidden');
    receiverProcessSection.classList.add('hidden');
    receiverProcessSection.innerHTML = '';
    showReceiverProcessBtn.disabled = true;
    stopAnimations();
}

function resetAll() {
    stopAnimations();
    originalBinaryData = []; checksum = ''; transmittedData = [];
    calculationSteps = []; receiverCalculationSteps = [];
    corruptedData = []; flippedBits = []; binaryInput.value = '';

    senderOutput.classList.add('hidden');
    processSection.classList.add('hidden');
    processContainer.innerHTML = '';
    errorOutput.classList.add('hidden');
    resetReceiverView();
    segmentsGrid.innerHTML = '';

    showProcessBtn.disabled = true;
    errorBtn.disabled = true;
    clearErrorBtn.disabled = true;
    verifyBtn.disabled = true;
    binaryInput.focus();
}

// ===================================
// Event Listeners
// ===================================

generateBtn.onclick = generateChecksum;
showProcessBtn.onclick = renderAdditionProcess;
showReceiverProcessBtn.onclick = renderReceiverProcess;
errorBtn.onclick = introduceRandomError;
clearErrorBtn.onclick = clearErrors;
verifyBtn.onclick = verifyData;
resetBtn.onclick = resetAll;

binaryInput.onkeypress = (e) => { if (e.key === 'Enter') generateChecksum(); };
document.addEventListener('DOMContentLoaded', resetAll);
