/**
 * FRONTEND DEMONSTRATION DATA ONLY.
 *
 * Each Problem Statement carries its own configurable selection start and end
 * timestamps so future organizer scheduling controls can directly manage
 * per-problem windows. Relative offsets are anchored to module load so all
 * three window states (OPEN, UPCOMING, CLOSED) can be tested live.
 */

const MIN = 60 * 1000;
const ANCHOR_MS = Date.now();

export const PS_CATEGORIES = [
  'Embedded Systems',
  'VLSI Design',
  'Communication Systems',
  'Signal Processing',
  'IoT',
  'Robotics',
  'Circuit Design',
  'General Electronics',
];

export const PS_DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export const MOCK_PROBLEM_STATEMENTS = [
  {
    id: 'PS-ECE-01',
    title: 'Smart Wearable ECG & Fall-Detection Node',
    shortDescription:
      'Design a low-power wearable biomedical front-end capable of single-lead ECG acquisition and real-time fall detection alerts.',
    fullDescription:
      'Build an embedded biomedical monitoring node integrating an analog front-end (AFE) for single-lead ECG capture alongside a 3-axis accelerometer/IMU. The firmware must filter baseline wander and 50/60 Hz powerline interference in real time and flag sudden impact/fall events with minimal false positives.',
    expectedSolution:
      'Working hardware/simulation prototype showing clean ECG waveform filtering, heart-rate estimation, fall-event trigger threshold logic, and BLE alert transmission.',
    technicalRequirements: [
      'MCU with BLE 5.0+ support (e.g., nRF52840 / ESP32-C3)',
      'Instrumentation amplifier / AFE with CMRR >= 80 dB',
      'Sampling rate >= 250 Hz for ECG channel',
      'Average active current <= 12 mA on 3.7V LiPo cell',
    ],
    category: 'Embedded Systems',
    difficulty: 'Intermediate',
    opensAt: ANCHOR_MS - 20 * MIN,
    closesAt: ANCHOR_MS + 45 * MIN,
  },
  {
    id: 'PS-ECE-02',
    title: 'Low-Power RISC-V Hardware AES-128 Accelerator',
    shortDescription:
      'Implement a memory-mapped AES-128 encryption coprocessor in Verilog/SystemVerilog with cycle-accurate testbench verification.',
    fullDescription:
      'Design and verify a compact, side-channel-aware AES-128 encryption core intended for resource-constrained RISC-V edge microcontrollers. Focus on balancing LUT/area footprint against throughput per clock cycle using an iterative key-expansion architecture.',
    expectedSolution:
      'Synthesizable RTL module, APB/AXI-Lite bus wrapper, NIST test-vector verification waveforms, and area/power/latency synthesis report.',
    technicalRequirements: [
      'Synthesizable Verilog-2001 or SystemVerilog RTL',
      'Pass all NIST FIPS-197 known-answer test vectors',
      'Target clock frequency >= 50 MHz on Artix-7 FPGA',
      'Include documented timing and resource utilization summary',
    ],
    category: 'VLSI Design',
    difficulty: 'Advanced',
    opensAt: ANCHOR_MS - 15 * MIN,
    closesAt: ANCHOR_MS + 60 * MIN,
  },
  {
    id: 'PS-ECE-03',
    title: 'Adaptive Noise Cancellation DSP for Assistive Audio',
    shortDescription:
      'Develop a real-time LMS/NLMS adaptive filtering pipeline to suppress stationary and babble noise in speech signals.',
    fullDescription:
      'Implement a dual-microphone adaptive noise cancellation system targeting assistive listening hardware. Evaluate convergence speed, Signal-to-Noise Ratio (SNR) improvement, and fixed-point quantization effects suitable for deployment on a Cortex-M4F or DSP.',
    expectedSolution:
      'Simulated or hardware-in-the-loop DSP pipeline demonstrating >= 10 dB SNR gain across noisy street and cafeteria audio benchmarks.',
    technicalRequirements: [
      'LMS or Normalized LMS (NLMS) adaptive filter implementation',
      '16 kHz audio sample rate with <= 15 ms frame latency',
      'Fixed-point Q15 or single-precision FPU analysis',
      'Quantitative SNR and PESQ/STOI comparison plots',
    ],
    category: 'Signal Processing',
    difficulty: 'Intermediate',
    opensAt: ANCHOR_MS - 10 * MIN,
    closesAt: ANCHOR_MS + 35 * MIN,
  },
  {
    id: 'PS-ECE-04',
    title: 'Sub-10mW LoRaWAN Edge Sensor Node with Energy Harvesting',
    shortDescription:
      'Design an ultra-low-power multi-sensor telemetry node utilizing solar/piezoelectric harvesting and adaptive sleep duty cycling.',
    fullDescription:
      'Design an ultra-low-power multi-sensor telemetry node utilizing solar/piezoelectric harvesting and adaptive sleep duty cycling for smart agriculture. The system must dynamically adjust LoRa spreading factor and transmission cadence based on supercapacitor state-of-charge.',
    expectedSolution:
      'Power-budgeted schematic, sleep-wake state machine firmware, and link-budget simulation demonstrating multi-day autonomous operation.',
    technicalRequirements: [
      'Deep-sleep quiescent current <= 25 uA',
      'Sub-GHz LoRa transceiver (865/915 MHz band)',
      'MPPT or cold-start energy harvesting PMIC stage',
      'Adaptive payload compression <= 24 bytes per uplink',
    ],
    category: 'IoT',
    difficulty: 'Beginner',
    opensAt: ANCHOR_MS - 25 * MIN,
    closesAt: ANCHOR_MS + 50 * MIN,
  },
  {
    id: 'PS-ECE-05',
    title: 'Autonomous PID Line-Following & Obstacle-Avoidance Rover',
    shortDescription:
      'Build a dual-loop PID motor controller with IR array tracking and ultrasonic/ToF obstacle rerouting.',
    fullDescription:
      'Engineer a compact differential-drive robotics platform capable of high-speed path tracking over sharp intersections while smoothly braking and detouring around unexpected obstacles using sensor fusion.',
    expectedSolution:
      'Control loop schematic, tuned PID parameter telemetry logs, and demonstration of autonomous obstacle bypass without losing track lock.',
    technicalRequirements: [
      'Closed-loop encoder feedback with >= 100 Hz PID update rate',
      'H-bridge motor driver with flyback & overcurrent protection',
      'Time-of-Flight (VL53L0X) or ultrasonic forward sensing',
      'Clean PCB/perfboard power isolation between logic and motors',
    ],
    category: 'Robotics',
    difficulty: 'Beginner',
    opensAt: ANCHOR_MS + 20 * MIN,
    closesAt: ANCHOR_MS + 90 * MIN,
  },
  {
    id: 'PS-ECE-06',
    title: 'Software-Defined Radio (SDR) Spectrum Occupancy Monitor',
    shortDescription:
      'Construct an RF spectrum scanner detecting ISM band congestion and classifying narrowband vs wideband interferers.',
    fullDescription:
      'Design a wideband RF monitoring pipeline using an SDR front-end or simulated I/Q baseband stream to compute real-time FFT power spectral density, energy detection thresholds, and channel occupancy heatmaps across the 433 MHz or 2.4 GHz ISM bands.',
    expectedSolution:
      'Live or replayed I/Q spectrum waterfall, CFAR energy detector metrics, and automated channel recommendation output.',
    technicalRequirements: [
      'Complex I/Q baseband processing with FFT size >= 1024',
      'Windowing (Hann/Blackman) and Welch PSD averaging',
      'Dynamic noise-floor estimation (CFAR or percentile method)',
      'Exportable occupancy report in JSON/CSV format',
    ],
    category: 'Communication Systems',
    difficulty: 'Advanced',
    opensAt: ANCHOR_MS + 40 * MIN,
    closesAt: ANCHOR_MS + 115 * MIN,
  },
  {
    id: 'PS-ECE-07',
    title: 'Precision MPPT Solar Buck-Boost Charge Controller',
    shortDescription:
      'Simulate and design a high-efficiency synchronous DC-DC converter with Perturb-and-Observe MPPT for 12V LiFePO4 packs.',
    fullDescription:
      'Design a non-inverting 4-switch buck-boost power stage capable of tracking the maximum power point of a 20W solar panel under partial shading while safely regulating constant-current/constant-voltage charging for a 12.8V LiFePO4 battery.',
    expectedSolution:
      'SPICE/Simulink switching waveforms, inductor/MOSFET loss breakdown, and closed-loop CC/CV + MPPT efficiency curves >= 92%.',
    technicalRequirements: [
      'Input range 6V–24V DC, output regulated 14.4V LiFePO4 charge',
      'Switching frequency >= 100 kHz with dead-time control',
      'Peak conversion efficiency >= 92% at nominal load',
      'Hardware over-voltage and reverse-polarity protection',
    ],
    category: 'Circuit Design',
    difficulty: 'Intermediate',
    opensAt: ANCHOR_MS - 95 * MIN,
    closesAt: ANCHOR_MS - 15 * MIN,
  },
];
