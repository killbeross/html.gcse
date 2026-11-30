import { TopicKnowledge } from '../../types';

export const STEM_SCIENCE_CS_KNOWLEDGE: TopicKnowledge[] = [
  // =========================================================
  // OCR COMPUTER SCIENCE (J277) — 11 MODULES
  // =========================================================
  {
    id: 'cs-1-1-systems-architecture',
    subjectId: 'cs',
    topic: '1.1 Systems Architecture (CPU, Von Neumann & FDE)',
    paper: 'Paper 1 (J277/01)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Purpose of the CPU & Fetch-Decode-Execute (FDE) Cycle',
      'ALU, Control Unit (CU), Cache & System Clock',
      'Von Neumann registers: PC, MAR, MDR, Accumulator (ACC)',
      'CPU Performance: Clock Speed, Cache Size, Number of Cores',
      'Embedded Systems: purpose, characteristics & examples'
    ],
    summary:
      'Paper 1 opens with how the Von Neumann processor executes stored programs using the FDE cycle across shared memory and control registers.',
    keyPoints: [
      'Fetch: PC holds address of next instruction → copied to MAR → PC increments by 1 → data/instruction fetched from RAM into MDR (copied to CIR).',
      'Decode/Execute: CU decodes instruction and coordinates buses; ALU performs arithmetic/logic operations storing results in the Accumulator (ACC).',
      'Clock speed = FDE cycles per second (Hz). Larger L1/L2 cache reduces slow trips to main RAM. Multiple cores enable parallel instruction processing (if software supports multithreading).',
      'Embedded system: dedicated microprocessor built inside a larger mechanical/electrical system (washing machine, ECU, MRI scanner).'
    ],
    formulasOrQuotes: [
      'PC → MAR → RAM → MDR → CIR → CU / ALU → ACC',
      '1 GHz = 1 billion (10⁹) FDE cycles per second',
      'Von Neumann stored-program concept: Data + Instructions share RAM'
    ],
    workedExample: {
      title: 'Explaining Cache & Core Trade-offs (OCR 4-Mark)',
      question: 'Explain why doubling the number of CPU cores does not always double computer performance.',
      solution:
        '1. Software must be programmed for parallel execution (multithreading); purely sequential tasks run on a single core.\n2. Cores spend overhead time synchronising and sharing resources (buses, RAM, shared L3 cache), creating memory bottlenecks.'
    },
    examinerPitfalls: [
      'Saying the PC "holds the next instruction" — you lose the mark! It holds the MEMORY ADDRESS of the next instruction.',
      'Confusing MAR (holds address) with MDR (holds actual data/instruction fetched from RAM).',
      'Assuming more RAM directly speeds up CPU clock cycles — only cache sits inside/adjacent to the CPU.'
    ],
    keywords: ['cpu', 'fde', 'fetch', 'decode', 'execute', 'von neumann', 'pc', 'mar', 'mdr', 'accumulator', 'alu', 'cache', 'clock speed', 'cores', 'embedded']
  },
  {
    id: 'cs-1-2-memory-storage-data',
    subjectId: 'cs',
    topic: '1.2 Memory, Secondary Storage & Data Representation',
    paper: 'Paper 1 (J277/01)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'RAM (volatile) vs ROM (non-volatile BIOS/bootstrap) & Virtual Memory',
      'Secondary Storage: Magnetic (HDD), Solid State (SSD/Flash), Optical',
      'Units: Bit, Nibble, Byte, KB, MB, GB, TB, PB (×1000 in OCR J277!)',
      'Binary/Denary/Hexadecimal conversion, Binary Addition & Overflow, Shifts',
      'ASCII vs Unicode, Bitmap Images (width×height×colour depth), Sound (sample rate×bit depth×duration)',
      'Compression: Lossy (MP3/JPEG) vs Lossless (ZIP/PNG/FLAC)'
    ],
    summary:
      'Section 1.2 carries heavy calculation and comparison marks: OCR defines storage prefixes in decimal powers of 1,000 (not 1,024!), tests binary arithmetic/shifts, and examines file size calculations.',
    keyPoints: [
      'OCR J277 Unit Standard: 1 KB = 1000 bytes, 1 MB = 1000 KB, 1 GB = 1000 MB, 1 TB = 1000 GB (1 byte = 8 bits, 1 nibble = 4 bits).',
      'Virtual Memory: secondary storage partition used when RAM is full; excessive paging causes disk thrashing.',
      'Binary shifts: Left shift by k bits = multiply by 2^k; Right shift by k bits = integer divide by 2^k (losing least significant precision).',
      'Hexadecimal is used by programmers because 1 hex digit represents exactly 1 nibble (4 bits), making MAC addresses/colour codes shorter and easier to read than binary.'
    ],
    formulasOrQuotes: [
      'Image File Size (bits) = Width (px) × Height (px) × Colour Depth (bits)  [+ Metadata]',
      'Sound File Size (bits) = Sample Rate (Hz) × Bit Depth (bits) × Duration (s)',
      '8-bit Overflow: sum > 255 requires a 9th bit that does not fit in an 8-bit register'
    ],
    workedExample: {
      title: 'Sound File Size Calculation (OCR Mark Scheme)',
      question: 'A 30-second mono audio clip has a sample rate of 44,000 Hz and a bit depth of 16 bits. Calculate the file size in megabytes (MB).',
      solution:
        '1. Bits = 44,000 × 16 × 30 = 21,120,000 bits.\n2. Bytes = 21,120,000 ÷ 8 = 2,640,000 bytes.\n3. Kilobytes = 2,640,000 ÷ 1,000 = 2,640 KB.\n4. Megabytes = 2,640 ÷ 1,000 = 2.64 MB.'
    },
    examinerPitfalls: [
      'Dividing by 1,024 instead of 1,000 in OCR J277 (OCR specifies 1,000 for J277!).',
      'Forgetting to divide BITS by 8 to convert to BYTES.',
      'Saying hexadecimal is smaller in memory than binary — computers still store binary; hex is purely a compact human display notation!'
    ],
    keywords: ['ram', 'rom', 'virtual memory', 'thrashing', 'ssd', 'hdd', 'optical', 'binary', 'hexadecimal', 'overflow', 'shift', 'ascii', 'unicode', 'bitmap', 'colour depth', 'sample rate', 'lossy', 'lossless']
  },
  {
    id: 'cs-1-3-networks-protocols',
    subjectId: 'cs',
    topic: '1.3 Computer Networks, Topologies & Protocols',
    paper: 'Paper 1 (J277/01)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'LAN vs WAN & factors affecting network performance (bandwidth, latency, users)',
      'Client-Server vs Peer-to-Peer networks',
      'Hardware: NIC, Switch (MAC table), Router (IP packets), WAP, Transmission media',
      'The Internet: DNS (Domain Name System), Web Hosting & Cloud storage/computing',
      'Topologies: Star (central switch) vs Full/Partial Mesh',
      'Standards & Protocols: TCP/IP 4-layer model, HTTP/HTTPS, FTP, POP3/IMAP/SMTP, Wi-Fi channels'
    ],
    summary:
      'Networking requires distinguishing LAN/WAN hardware, comparing Star vs Mesh resilience, tracing how DNS resolves URLs to IP addresses, and matching every protocol to its role and TCP/IP layer.',
    keyPoints: [
      'Switch connects devices within a LAN using MAC addresses; Router connects different networks (LAN to WAN/Internet) forwarding packets via IP addresses.',
      'Star topology: easy to add devices, one broken cable only stops that node, BUT central switch is a single point of failure.',
      'Mesh topology: self-healing/multiple redundant routes (no single point of failure), ideal for wireless IoT/Wi-Fi, though wired full mesh is expensive.',
      'Email protocols: SMTP sends emails; POP3 downloads & deletes from server; IMAP keeps & synchronises emails on the server across devices.'
    ],
    formulasOrQuotes: [
      'TCP/IP 4 Layers: Application → Transport → Internet → Link',
      'DNS: Converts human URL (bbc.co.uk) → IP address',
      'Email: SMTP (Send) | IMAP (Sync on server) | POP3 (Download & delete)'
    ],
    workedExample: {
      title: 'How a Browser Loads a Website (DNS + Protocols)',
      question: 'Describe how DNS and protocols work together when Matthew types www.physicsandmathstutor.com into his browser.',
      solution:
        '1. The browser sends the domain name to a DNS server.\n2. The DNS translates the domain name into its IPv4/IPv6 IP address (checking local cache/root/authoritative DNS if needed).\n3. Using HTTPS (encrypted HTTP), TCP splits the request into packets.\n4. Routers forward IP packets across the Internet to the web server, which returns encrypted HTML/CSS packets for the browser to reassemble and render.'
    },
    examinerPitfalls: [
      'Saying "a switch routes between the Internet and LAN" — switches use MAC inside a LAN; ROUTERS connect networks via IP.',
      'Forgetting that HTTPS encrypts traffic whereas HTTP transmits plaintext.',
      'Confusing POP3 (downloads & deletes) with IMAP (synchronises across multiple devices).'
    ],
    keywords: ['network', 'lan', 'wan', 'star', 'mesh', 'switch', 'router', 'nic', 'dns', 'tcp/ip', 'http', 'https', 'ftp', 'imap', 'pop3', 'smtp', 'protocol', 'mac address', 'ip address']
  },
  {
    id: 'cs-1-4-network-security',
    subjectId: 'cs',
    topic: '1.4 Network Security & Vulnerabilities',
    paper: 'Paper 1 (J277/01)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Attack vectors: Malware (virus, worm, trojan, ransomware, spyware)',
      'Social Engineering (phishing, pretexting) & Brute-Force attacks',
      'DoS / DDoS, Data Interception/Packet Sniffing & SQL Injection',
      'Preventative measures: Penetration testing (white/black box), Anti-malware, Firewalls',
      'User Access Levels, Strong Passwords/MFA, Encryption & Physical Security'
    ],
    summary:
      'Network Security pairs specific cyber threats with exact technical countermeasures (for instance, input sanitisation/parameterised queries against SQL injection, rather than simply "install antivirus").',
    keyPoints: [
      'Social engineering exploits human psychology (e.g. phishing emails); technical firewalls cannot stop an employee handing over their password — training does!',
      'SQL Injection inserts malicious SQL code (e.g. \' OR 1=1 --) into input boxes to manipulate backend databases. Prevented by INPUT SANITISATION and parameterised queries.',
      'Brute-force attacks try every password combination automatically → mitigate with strong passwords, account lockout limits, and multi-factor authentication (MFA).',
      'Firewall inspects incoming/outgoing packets against security rules to block unauthorised traffic; Encryption scrambles intercepted data into ciphertext.'
    ],
    formulasOrQuotes: [
      'SQL Injection → Defend with Input Sanitisation & Validation',
      'Data Interception → Defend with Encryption (TLS/WPA2)',
      'Malware → Defend with Anti-malware & Patch Management'
    ],
    workedExample: {
      title: 'Matching Threats to Prevention (OCR 6-Mark Scenario)',
      question: 'A school portal suffers unauthorised access to pupil grades via login forms and intercepted Wi-Fi traffic. Identify two attack methods and appropriate preventions.',
      solution:
        '1. SQL Injection on login forms: Attackers type crafted SQL strings to bypass authentication or dump tables. Prevention: Apply input validation/sanitisation and parameterised SQL statements.\n2. Data Interception (Eavesdropping) on Wi-Fi: Packet sniffers read unencrypted traffic. Prevention: Enforce HTTPS (TLS) encryption and WPA2/WPA3 Wi-Fi encryption so intercepted packets are unreadable.'
    },
    examinerPitfalls: [
      'Prescribing "anti-malware software" for Phishing or SQL Injection — examiners award 0 marks for generic mismatches!',
      'Saying encryption stops hackers from intercepting packets — it DOES NOT stop interception; it stops hackers UNDERSTANDING intercepted packets!'
    ],
    keywords: ['security', 'malware', 'phishing', 'social engineering', 'brute force', 'dos', 'ddos', 'sql injection', 'interception', 'firewall', 'penetration testing', 'encryption', 'sanitisation']
  },
  {
    id: 'cs-1-5-systems-software',
    subjectId: 'cs',
    topic: '1.5 Systems Software (OS & Utilities)',
    paper: 'Paper 1 (J277/01)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Operating System roles: User Interface (GUI/CLI/Menu/NL)',
      'Memory Management, Multitasking (CPU time slicing), Peripheral/Driver Management',
      'User Management (accounts, permissions) & File Management',
      'Utility Software: Encryption, Defragmentation, Data Compression'
    ],
    summary:
      'Systems software manages hardware and keeps systems healthy. OCR specifically examines how an OS creates the illusion of multitasking on a single CPU core and why HDDs (unlike SSDs!) benefit from defragmentation.',
    keyPoints: [
      'Multitasking: the OS allocates rapid CPU time slices to each active process and swaps memory pages in RAM between applications.',
      'Device Drivers translate generic OS requests into hardware-specific commands for printers, GPUs, and peripherals.',
      'Defragmentation reorders scattered file blocks into contiguous sectors on MAGNETIC HDDs so read/write heads seek faster. (NEVER defragment an SSD — it wastes finite write cycles and gains no seek speed!).',
      'Lossless compression utility (ZIP/GZIP) reduces storage footprint for backup/transmission while preserving exact bit-for-bit restoration.'
    ],
    formulasOrQuotes: [
      '5 OS Pillars: UI | Memory & Multitasking | Peripherals (Drivers) | Users | Files',
      'Utilities: Encryption | Defragmentation (HDD only!) | Compression'
    ],
    workedExample: {
      title: 'Why Defragmenting an HDD Improves Speed',
      question: 'Explain how disk defragmentation improves performance on a magnetic hard disk drive.',
      solution:
        '1. Over time, creating/deleting files splits file clusters across non-contiguous sectors on the magnetic platter.\n2. Defragmentation reorganises related clusters next to each other (contiguous) and consolidates free space.\n3. The mechanical read/write arm therefore makes fewer physical movements across tracks, reducing seek latency when loading files.'
    },
    examinerPitfalls: [
      'Claiming defragmentation "creates more free storage capacity" — it only REORGANISES existing data; total capacity stays identical!',
      'Recommending defragmentation to speed up a Solid State Drive (SSD).'
    ],
    keywords: ['operating system', 'os', 'multitasking', 'driver', 'peripheral', 'utility', 'defragmentation', 'gui', 'cli', 'compression']
  },
  {
    id: 'cs-1-6-impacts-ethics-law',
    subjectId: 'cs',
    topic: '1.6 Ethical, Legal, Cultural & Environmental Impacts',
    paper: 'Paper 1 (J277/01)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Ethical & Cultural issues: Privacy, AI bias, Digital Divide, Automation',
      'Environmental impacts: Fossil fuel power in data centres, Toxic e-waste',
      'Data Protection Act 2018 (UK GDPR) & Computer Misuse Act 1990',
      'Copyright, Designs and Patents Act 1988 & Creative Commons Licensing',
      'Software Licensing: Open Source vs Proprietary software'
    ],
    summary:
      'Paper 1 always features an 8-mark extended essay question on societal, ethical, legal, and environmental impacts of a technology scenario — demanding structured, balanced stakeholder analysis.',
    keyPoints: [
      'Computer Misuse Act 1990 (3 offences): (1) Unauthorised access to computer material, (2) Unauthorised access with intent to commit further offences, (3) Unauthorised modification of computer material (e.g. deploying malware).',
      'Data Protection Act 2018 (GDPR): personal data must be accurate, minimal, kept no longer than necessary, securely protected, and processed lawfully/transparently.',
      'Open Source distributes source code freely for community inspection and modification (often free, peer-reviewed security, less official support). Proprietary distributes compiled machine code under paid/restricted EULA with guaranteed vendor support.'
    ],
    formulasOrQuotes: [
      'DPA 2018 (Privacy/Data) | CMA 1990 (Hacking/Malware) | CDPA 1988 (IP/Piracy)',
      'Creative Commons: BY (Attribution), NC (Non-Commercial), SA (ShareAlike), ND (NoDerivs)',
      '8-Mark Essay Formula: Ethical + Legal + Cultural + Environmental + Balanced Conclusion'
    ],
    workedExample: {
      title: 'Comparing Open Source vs Proprietary for a Business',
      question: 'Give two advantages of choosing Proprietary software over Open Source software for a hospital.',
      solution:
        '1. Guaranteed vendor accountability & SLA customer support if a mission-critical bug appears.\n2. Thoroughly pre-tested, polished user interface and compatibility updates pushed centrally without requiring in-house source-code recompilation.'
    },
    examinerPitfalls: [
      'Confusing Data Protection Act (about personal data rights) with Computer Misuse Act (about unauthorised hacking/viruses).',
      'Writing an 8-mark essay that only talks about ONE dimension (e.g. only privacy) — always cover Ethical, Legal, Environmental, and Stakeholders!'
    ],
    keywords: ['ethical', 'legal', 'cultural', 'environmental', 'gdpr', 'data protection', 'computer misuse', 'copyright', 'open source', 'proprietary', 'e-waste', 'digital divide', 'creative commons']
  },
  {
    id: 'cs-2-1-algorithms',
    subjectId: 'cs',
    topic: '2.1 Algorithms, Searching & Sorting',
    paper: 'Paper 2 (J277/02)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Computational thinking: Abstraction, Decomposition, Algorithmic Thinking',
      'Flowcharts, Pseudocode & OCR Exam Reference Language (ERL)',
      'Trace tables for debugging & predicting variable states',
      'Searching algorithms: Linear Search vs Binary Search',
      'Sorting algorithms: Bubble Sort, Merge Sort & Insertion Sort'
    ],
    summary:
      'Section 2.1 blends algorithmic reasoning with trace-by-trace execution of OCR\'s canonical search and sort algorithms.',
    keyPoints: [
      'Abstraction: removing unnecessary detail to focus on key problem elements. Decomposition: breaking a large problem down into smaller manageable sub-problems.',
      'Linear Search: checks item by item; works on UNSORTED lists; slow O(n) on huge lists. Binary Search: finds midpoint, compares, discards half; requires SORTED list; extremely fast O(log n).',
      'Bubble Sort: compares adjacent pairs and swaps if out of order across repeated passes until a pass completes with zero swaps.',
      'Merge Sort: divide-and-conquer — splits list recursively to size 1, then merges pairs in sorted order. Consistent O(n log n) speed, uses extra RAM. Insertion Sort: shifts each item left into the sorted prefix — fast on nearly-sorted small lists.'
    ],
    formulasOrQuotes: [
      'Binary Search Midpoint: mid = (low + high) DIV 2  [List MUST be sorted!]',
      'Bubble Sort: Adjacent swaps per pass; stop when swapFlag == False',
      'Merge Sort: Divide in half down to 1-element sublists, then merge in order'
    ],
    workedExample: {
      title: 'Binary Search Step Trace',
      question: 'Show the items examined when using Binary Search to find 42 in [8, 14, 21, 35, 42, 60, 77].',
      solution:
        '1. Low=0 (8), High=6 (77) → Mid index 3: value is 35. Since 42 > 35, discard left half [8..35].\n2. Low=4 (42), High=6 (77) → Mid index 5: value is 60. Since 42 < 60, discard right half [60..77].\n3. Low=4 (42), High=4 (42) → Mid index 4: value is 42. TARGET FOUND in 3 comparisons!'
    },
    examinerPitfalls: [
      'Showing Merge Sort "splitting" without showing the ordered MERGING passes step-by-step!',
      'Using Binary Search on an unsorted array without sorting it first.',
      'Skipping rows in a trace table when a variable overwrites itself inside a loop.'
    ],
    keywords: ['algorithm', 'abstraction', 'decomposition', 'linear search', 'binary search', 'bubble sort', 'merge sort', 'insertion sort', 'trace table', 'flowchart', 'pseudocode']
  },
  {
    id: 'cs-2-2-programming-sql',
    subjectId: 'cs',
    topic: '2.2 Programming Fundamentals, Arrays & SQL',
    paper: 'Paper 2 (J277/02)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Variables, Constants, Operators (DIV, MOD, ^, ==, !=) & Casting',
      'Control Flow: Sequence, Selection (if/elseif/switch) & Iteration (for/while/do-until)',
      'Data Types (int, real/float, char, string, boolean) & String manipulation',
      '1D & 2D Arrays (zero-indexed grids board[row, col])',
      'Subroutines: Procedures vs Functions (return values & local/global scope)',
      'File Handling (openRead, openWrite, readLine, endOfFile, close) & SQL (SELECT/FROM/WHERE/AND/OR/LIKE)'
    ],
    summary:
      'Paper 2 Section B tests practical coding logic in OCR Exam Reference Language or Python — including file handling loops, 2D array traversal, functions returning values, and basic SQL queries.',
    keyPoints: [
      'MOD gives the remainder (e.g. 17 MOD 5 == 2); DIV gives the integer quotient (17 DIV 5 == 3).',
      'Function RETURNS a value to the caller; Procedure executes a block of code WITHOUT returning a value.',
      'OCR 2D arrays are zero-indexed: grid[row, col]. Iterating a whole 2D grid requires nested FOR loops.',
      'SQL basics in J277: SELECT field1, field2 FROM tableName WHERE condition (Wildcard * selects all columns; LIKE uses %).'
    ],
    formulasOrQuotes: [
      'Selection: if ... elseif ... else ... endif  |  switch ... case ... default ... endswitch',
      'Count-controlled: for i = 0 to 9 ... next i  |  Condition: while ... endwhile',
      'SQL: SELECT StudentName FROM Pupils WHERE YearGroup == 11 AND Score >= 80'
    ],
    workedExample: {
      title: 'Reading & Counting Lines from a Text File (OCR ERL)',
      question: 'Write an algorithm using OCR Exam Reference Language to open "scores.txt", count how many lines exist, and close the file.',
      solution:
        'file = open("scores.txt")\ncount = 0\nwhile NOT file.endOfFile()\n    line = file.readLine()\n    count = count + 1\nendwhile\nfile.close()\nprint(count)'
    },
    examinerPitfalls: [
      'Forgetting to close a file after reading/writing (file.close()).',
      'Confusing 1-based indexing with 0-based indexing in array/string slicing.',
      'Using = for assignment inside an IF condition instead of == (equality test).'
    ],
    keywords: ['variable', 'constant', 'div', 'mod', 'array', '2d array', 'function', 'procedure', 'file handling', 'sql', 'select', 'where', 'string manipulation', 'iteration', 'selection']
  },
  {
    id: 'cs-2-3-robust-programs',
    subjectId: 'cs',
    topic: '2.3 Producing Robust Programs & Testing',
    paper: 'Paper 2 (J277/02)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Defensive Design: Input Validation (range, length, type, presence, format)',
      'Input Sanitisation & Anticipating Misuse (authentication, contingency)',
      'Maintainability: Indentation, Comments, Meaningful Identifiers, Subroutines',
      'Errors: Syntax Errors vs Logic Errors',
      'Iterative & Final Testing: Normal, Boundary/Extreme, Invalid & Erroneous test data'
    ],
    summary:
      'Producing Robust Programs examines how software prevents crashes and stays maintainable, plus systematically selecting test data cases.',
    keyPoints: [
      'Validation checks data obeys rules BEFORE processing (e.g. age between 1 and 120); Sanitisation removes unwanted characters (like quotes or script tags) before processing.',
      'Syntax error: violates grammar rules of language (missing colon/bracket) — prevents translation/compilation. Logic error: program runs cleanly without crashing, yet produces the wrong result (e.g. > instead of >=).',
      'Test data types: Normal (valid middle values, e.g. 50 for 1–100), Boundary (edges just inside/outside valid limits: 1, 100, 0, 101), Erroneous/Invalid (wrong type or outside range: "abc", −5).'
    ],
    formulasOrQuotes: [
      '4 Maintainability Techniques: Comments | Indentation | Meaningful Identifiers | Modularity',
      '4 Test Cases for valid range [1..100]: Normal (50), Boundary (1, 100), Invalid (150), Erroneous ("hello")'
    ],
    workedExample: {
      title: 'Choosing Complete Test Data (OCR 4-Mark)',
      question: 'A program accepts integer test scores from 0 to 80 inclusive. Suggest one Normal, one Boundary, and one Erroneous test value with expected outcomes.',
      solution:
        '• Normal: 45 → Accepted (valid integer inside range).\n• Boundary: 0 or 80 → Accepted; −1 or 81 → Rejected (edge of valid/invalid limits).\n• Erroneous: "fifty" or 42.5 → Rejected (invalid data type; not an integer).'
    },
    examinerPitfalls: [
      'Claiming comments make code run FASTER — comments are stripped out by the compiler/interpreter; they only help HUMANS read/maintain code!',
      'Using "wrong spelling" as an example of Validation when a length check/type check/range check is required.'
    ],
    keywords: ['defensive design', 'validation', 'sanitisation', 'maintainability', 'syntax error', 'logic error', 'test data', 'boundary', 'erroneous', 'iterative testing']
  },
  {
    id: 'cs-2-4-boolean-logic',
    subjectId: 'cs',
    topic: '2.4 Boolean Logic & Logic Gates',
    paper: 'Paper 2 (J277/02)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'AND, OR, NOT logic gate symbols & truth tables',
      'Combining up to 3 inputs across multi-gate logic diagrams',
      'Writing Boolean expressions P = NOT(A AND B) OR C',
      'Translating logic expressions into truth tables & diagrams'
    ],
    summary:
      'Boolean logic builds circuits and evaluates expressions cleanly in binary 0 (False) and 1 (True). Always add intermediate columns to truth tables for accuracy.',
    keyPoints: [
      'NOT (triangle + bubble): inverts single input (1→0, 0→1).',
      'AND (D-shape): outputs 1 ONLY when ALL inputs are 1.',
      'OR (curved shield): outputs 1 when AT LEAST ONE input is 1.',
      'Order of precedence when brackets are omitted: NOT → AND → OR.'
    ],
    formulasOrQuotes: [
      'Precedence: Brackets → NOT (¬) → AND (∧) → OR (∨)',
      'n inputs ⇒ 2ⁿ rows in Truth Table (e.g. 3 inputs A, B, C = 8 rows: 000 to 111)'
    ],
    workedExample: {
      title: 'Constructing a Logic Expression from a Truth Table / Circuit',
      question: 'An alarm outputs Q = 1 if Armed (A = 1) AND either Window broken (W = 1) OR Door opened (D = 1). Write the Boolean expression and evaluate for A=1, W=0, D=1.',
      solution:
        '1. Expression: Q = A AND (W OR D).\n2. Evaluate: (W OR D) = (0 OR 1) = 1.\n3. Q = 1 AND 1 = 1 (Alarm rings).'
    },
    examinerPitfalls: [
      'Writing XOR or NAND when OCR J277 ONLY uses AND, OR, and NOT gates!',
      'Dropping brackets around (W OR D) in A AND (W OR D), which changes meaning because AND binds tighter than OR.'
    ],
    keywords: ['boolean', 'logic gate', 'truth table', 'and gate', 'or gate', 'not gate', 'logic circuit']
  },
  {
    id: 'cs-2-5-languages-ides',
    subjectId: 'cs',
    topic: '2.5 Programming Languages & IDEs',
    paper: 'Paper 2 (J277/02)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'High-Level Languages (Python/C#/Java) vs Low-Level (Assembly & Machine Code)',
      'Translators: Assemblers, Compilers & Interpreters',
      'IDE Facilities: Editor, Error Diagnostics, Run-time Environment, Translators'
    ],
    summary:
      'Section 2.5 contrasts human-readable high-level code with hardware-close low-level code, compares how Compilers and Interpreters execute programs, and checks IDE debugging tools.',
    keyPoints: [
      'High-level code: portable across CPUs, uses English-like keywords, one line = many machine instructions (needs translator).',
      'Low-level Assembly uses short mnemonics (LDA, ADD, STA) 1-to-1 with CPU Machine Code; translated by an ASSEMBLER. Fast & memory-efficient for embedded devices/drivers.',
      'Compiler translates entire source code at once into a standalone executable (.exe) + lists all errors at end. Interpreter translates & runs line-by-line, stopping immediately at the first error (easier debugging, slower runtime, needs interpreter installed).',
      'IDE tools: Syntax highlighting/auto-complete (Editor), Breakpoints/Stepping/Watch window (Run-time & Error diagnostics), Integrated Compiler/Interpreter.'
    ],
    formulasOrQuotes: [
      'Compiler → Whole file → Executable (.exe) → End error report',
      'Interpreter → Line-by-line → No standalone exe → Stops at 1st error',
      'Assembler → Mnemonic Assembly → Machine Code binary (1:1)'
    ],
    workedExample: {
      title: 'Choosing Compiler vs Interpreter During Development vs Release',
      question: 'Why does a programmer often use an interpreter while coding, then a compiler before selling software?',
      solution:
        '• During development: An interpreter runs code immediately up to the first error without waiting for full recompilation, speeding up line-by-line debugging.\n• For release: A compiler generates a fast standalone machine-code executable that protects intellectual property (clients cannot read the source code) and needs no translator installed.'
    },
    examinerPitfalls: [
      'Saying "a compiler removes all errors from code" — it REPORTS syntax errors; the programmer must fix them, and logic errors still compile!',
      'Confusing IDE features (breakpoints, syntax highlighting) with Operating System features.'
    ],
    keywords: ['compiler', 'interpreter', 'assembler', 'high level', 'low level', 'assembly', 'machine code', 'ide', 'breakpoint', 'translator']
  },

  // =========================================================
  // AQA BIOLOGY (8461 HIGHER TRIPLE) — 8 MODULES
  // =========================================================
  {
    id: 'bio-1-cell-biology',
    subjectId: 'science-bio',
    topic: '1. Cell Biology & Microscopy (Paper 1)',
    paper: 'Paper 1 (8461/1H)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'Practicals 1–3: Microscopy, Antiseptics (Bio Only) & Osmosis',
    subtopics: [
      'Eukaryotic (plant/animal) vs Prokaryotic (bacterial plasmids) cells',
      'Light vs Electron microscopy (Magnification & Resolution) M = I / A',
      'Cell differentiation & specialisation (sperm, nerve, muscle, root hair, xylem, phloem)',
      'Mitosis cell cycle, Therapeutic cloning & Embryonic vs Adult Stem Cells',
      'Binary fission & Culturing microorganisms (Triple: aseptic technique, πr² inhibition zones)',
      'Diffusion, Osmosis & Active Transport (surface area:volume ratios)'
    ],
    summary:
      'Topic 1 establishes cellular ultrastructure, scale conversions (mm ↔ µm ↔ nm), aseptic microbiology techniques (Triple only), mitotic DNA replication, and transport across partially permeable membranes.',
    keyPoints: [
      'Unit chain: 1 mm = 1,000 µm = 1,000,000 nm (÷1000 going up, ×1000 going down). ALWAYS convert Image and Actual size to the SAME unit before computing M = I / A.',
      'Mitosis has 3 stages: (1) DNA replication & organelles double, (2) Mitosis: chromosomes pulled to opposite poles, (3) Cytokinesis: cell membrane/cytoplasm divides into two genetically identical diploid daughter cells.',
      'Osmosis is net movement of water molecules from a region of HIGH water concentration (dilute solution) to LOW water concentration (concentrated solution) across a partially permeable membrane.',
      'Active transport moves substances AGAINST a concentration gradient using energy from cellular respiration (mitochondria).'
    ],
    formulasOrQuotes: [
      'Magnification M = Image Size (I) ÷ Actual Size (A)',
      'Bacterial growth: Number = Initial × 2^n  (where n = time ÷ mean division time)',
      'Zone of inhibition area: A = π r²  (use radius, NOT diameter!)'
    ],
    workedExample: {
      title: 'Binary Fission & Standard Form (Triple Higher)',
      question: 'A bacterial culture starts with 5 cells and has a mean division time of 20 minutes. How many cells exist after 3 hours? Give answer in standard form.',
      solution:
        '1. Total minutes = 3 × 60 = 180 mins.\n2. Number of divisions n = 180 ÷ 20 = 9.\n3. Population = 5 × 2⁹ = 5 × 512 = 2,560.\n4. Standard form: 2.56 × 10³ cells.'
    },
    examinerPitfalls: [
      'Saying "active transport uses ATP/energy" without adding "released from respiration" (AQA marks require "energy from respiration").',
      'Calculating area of bacterial clear zone with diameter instead of halving to get radius r.',
      'Confusing magnification (making image look larger) with resolution (ability to distinguish two close points clearly).'
    ],
    keywords: ['cell', 'prokaryote', 'eukaryote', 'microscope', 'magnification', 'mitosis', 'stem cell', 'osmosis', 'diffusion', 'active transport', 'binary fission', 'aseptic', 'agar']
  },
  {
    id: 'bio-2-organisation',
    subjectId: 'science-bio',
    topic: '2. Organisation, Enzymes & Transport (Paper 1)',
    paper: 'Paper 1 (8461/1H)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'Practicals 4–5: Food Tests & Amylase pH Investigation',
    subtopics: [
      'Digestive system, Bile (emulsifies lipids & neutralises HCl) & Villi adaptations',
      'Enzymes (Amylase, Protease, Lipase): Lock & Key hypothesis & Denaturation',
      'Food Tests: Benedict’s (sugars), Iodine (starch), Biuret (protein), Sudan III/Ethanol (lipids)',
      'Heart structure (4 chambers, pacemaker in right atrium), Arteries/Veins/Capillaries & Blood',
      'Coronary Heart Disease (CHD): Stents, Statins, Artificial/Biological Valves & Cancer',
      'Plant tissues (Palisade, Spongy, Guard cells) & Transpiration vs Translocation'
    ],
    summary:
      'Topic 2 connects biochemical enzyme kinetics with mammalian circulatory physiology and plant vascular transport (xylem transpiration stream vs phloem active translocation).',
    keyPoints: [
      'Enzymes do NOT "die" at high temperatures or extreme pH — the protein active site changes shape (DENATURES) so the substrate no longer fits.',
      'Bile is NOT an enzyme! Produced in the liver, stored in gall bladder: (1) alkalinises stomach acid to optimum pH for small-intestine enzymes, (2) emulsifies large fat droplets to increase surface area for lipase.',
      'Arteries carry blood AWAY from heart under high pressure (thick muscular/elastic walls); Veins have valves and wide lumen; Capillaries are 1 cell thick for short diffusion path.',
      'Xylem: dead lignified cells carrying water + mineral ions UPWARD (transpiration). Phloem: living sieve tubes with companion cells transporting dissolved sugars BOTH ways (translocation).'
    ],
    formulasOrQuotes: [
      'Rate of enzyme reaction = 1000 ÷ Time taken (s)  [or cm³/min]',
      'Food tests: Starch→Iodine (Orange→Blue-Black) | Glucose→Benedict’s+Heat (Blue→Brick Red) | Protein→Biuret (Blue→Lilac)'
    ],
    workedExample: {
      title: 'Why Bile Speeds Up Fat Digestion (AQA 4-Mark)',
      question: 'Explain how bile helps lipase digest lipids rapidly in the small intestine.',
      solution:
        '1. Bile is alkaline, so it neutralises hydrochloric acid arriving from the stomach, providing the optimum alkaline pH for pancreatic lipase.\n2. Bile emulsifies large fat globules into tiny droplets, vastly increasing the surface area for lipase to collide with and break down lipids into fatty acids and glycerol.'
    },
    examinerPitfalls: [
      'Saying "enzymes are killed when heated" — instant 0 marks! Must say "denatured; active site changes shape".',
      'Forgetting you must HEAT Benedict’s solution in a water bath to test for reducing sugars.',
      'Stating bile breaks lipids into fatty acids/glycerol (lipase does the chemical digestion; bile physically emulsifies).'
    ],
    keywords: ['enzyme', 'denature', 'lock and key', 'amylase', 'lipase', 'protease', 'bile', 'food test', 'heart', 'artery', 'vein', 'stent', 'statin', 'xylem', 'phloem', 'transpiration', 'translocation']
  },
  {
    id: 'bio-3-infection-response',
    subjectId: 'science-bio',
    topic: '3. Infection & Response (Paper 1)',
    paper: 'Paper 1 (8461/1H)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Pathogens: Viral (Measles, HIV, TMV), Bacterial (Salmonella, Gonorrhoea), Fungal (Rose Black Spot), Protist (Malaria)',
      'Non-specific defences & Immune Response (Phagocytosis, Antibodies, Antitoxins)',
      'Vaccination (weakened/dead pathogen → memory lymphocytes → rapid secondary response)',
      'Antibiotics (kill bacteria ONLY!) vs Painkillers & Preclinical/Clinical Double-Blind Trials',
      'Higher/Triple Only: Monoclonal Antibodies (Hybridoma production & uses)',
      'Triple Only: Plant disease detection & Physical/Chemical/Mechanical plant defences'
    ],
    summary:
      'Topic 3 pairs pathogen biology and clinical drug development with two crucial Higher/Triple exclusives: Monoclonal Antibody production via myeloma-lymphocyte hybridomas and plant defence mechanisms.',
    keyPoints: [
      'Why vaccines prevent severe infection: dead/inactive pathogen antigens stimulate specific B-lymphocytes to produce antibodies and leave MEMORY CELLS. Upon real re-infection, antibodies are produced MUCH faster and in greater quantities.',
      'Monoclonal Antibodies (Higher/Triple): Inject mouse with antigen → extract spleen B-lymphocytes → fuse with fast-dividing myeloma tumour cells to form HYBRIDOMA cells → clone single hybridoma → harvest identical antibodies.',
      'Uses of Monoclonal Antibodies: pregnancy test kits (hCG), lab diagnostic ELISA tests, targeted cancer therapy (carrying toxic drugs/radioactive isotopes specifically to tumour antigens without harming healthy cells).',
      'Double-blind trials eliminate BOTH patient placebo effect AND doctor observational bias.'
    ],
    formulasOrQuotes: [
      'Lymphocyte (makes specific antibody) + Myeloma (divides endlessly) = Hybridoma Cell',
      'Antibiotics kill BACTERIA only — they CANNOT destroy viruses inside host cells!'
    ],
    workedExample: {
      title: 'Monoclonal Antibodies Targeted Cancer Treatment (Higher 4-Mark)',
      question: 'Explain how monoclonal antibodies reduce side effects compared to traditional chemotherapy.',
      solution:
        '1. Monoclonal antibodies have binding sites complementary ONLY to specific antigens found on cancer cells.\n2. Attached chemotherapy drugs or radioactive substances are delivered directly to the cancer cells.\n3. Healthy dividing body cells (like hair follicles or gut lining) are NOT bound, minimising damage and side effects.'
    },
    examinerPitfalls: [
      'Saying vaccines contain "antibiotics" instead of dead/inactive pathogens (antigens).',
      'Saying "memory cells remember the pathogen" — better to state "white blood cells respond rapidly to produce specific antibodies on secondary exposure".',
      'Forgetting why double-blind trials use placebos (so neither doctor nor patient knows who receives the real drug).'
    ],
    keywords: ['pathogen', 'virus', 'bacteria', 'malaria', 'vaccine', 'immune', 'phagocytosis', 'antibody', 'antibiotic', 'placebo', 'double blind', 'monoclonal', 'hybridoma', 'plant disease']
  },
  {
    id: 'bio-4-bioenergetics',
    subjectId: 'science-bio',
    topic: '4. Bioenergetics: Photosynthesis & Respiration (Paper 1)',
    paper: 'Paper 1 (8461/1H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practical 6: Pondweed Photosynthesis Rate vs Light Intensity',
    subtopics: [
      'Photosynthesis equation (endothermic) & 5 uses of glucose (cellulose, starch, lipids, amino acids + nitrates, respiration)',
      'Limiting factors: Light intensity, CO₂ concentration, Temperature, Chlorophyll',
      'Higher Only: Inverse Square Law (Light Intensity ∝ 1 / d²)',
      'Greenhouse economic optimisation (combining heat, CO₂ & artificial light)',
      'Aerobic vs Anaerobic respiration (Mammals: lactic acid; Yeast/Plants: fermentation ethanol + CO₂)',
      'Exercise response, Oxygen Debt (Higher: liver converts lactic acid back to glucose) & Metabolism'
    ],
    summary:
      'Bioenergetics links the thermodynamics of photosynthesis and respiration with Higher Tier limiting-factor calculations using the Inverse Square Law and hepatic lactic acid clearance.',
    keyPoints: [
      'Inverse Square Law (Higher): If distance d of lamp doubles (×2), light intensity drops by a factor of 2² = 4 (i.e. falls to 1/4)!',
      'On a limiting-factor graph: where the curve slopes upward, the x-axis factor IS limiting the rate; where the line flattens plateau-horizontal, SOMETHING ELSE (e.g. CO₂ or temperature) is limiting!',
      'Anaerobic respiration transfers MUCH LESS energy per glucose molecule because glucose oxidation is incomplete.',
      'Oxygen Debt (Higher): Extra oxygen required after vigorous exercise to react with accumulated lactic acid in the liver (converting it back into glucose, or oxidising it to CO₂ and water).'
    ],
    formulasOrQuotes: [
      'Photosynthesis (Endothermic): 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      'Aerobic Respiration (Exothermic): C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
      'Inverse Square Law: Relative Light Intensity = 1 / d²'
    ],
    workedExample: {
      title: 'Pondweed Light Intensity Inverse Square Law (Higher)',
      question: 'A pondweed lamp is moved from 10 cm away to 30 cm away. Calculate how the light intensity changes.',
      solution:
        '1. Distance increases by a factor of 30 / 10 = 3.\n2. By the inverse square law (I ∝ 1/d²), light intensity decreases by a factor of 3² = 9.\n3. Check directly: 1/10² = 0.01 vs 1/30² = 0.00111... (1/9th as bright).'
    },
    examinerPitfalls: [
      'Saying respiration "produces" or "creates" energy — energy cannot be created; respiration RELEASES / TRANSFERS energy!',
      'Forgetting plants respire 24 hours a day (day AND night), not just at night!',
      'Using an inverted bubble count without controlling water bath temperature (heat from lamp alters enzyme rate!).'
    ],
    keywords: ['photosynthesis', 'respiration', 'limiting factor', 'inverse square', 'pondweed', 'anaerobic', 'lactic acid', 'oxygen debt', 'fermentation', 'metabolism']
  },
  {
    id: 'bio-5-homeostasis',
    subjectId: 'science-bio',
    topic: '5. Homeostasis, Nervous System, Eye & Kidneys (Paper 2)',
    paper: 'Paper 2 (8461/2H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practicals 7–8: Human Reaction Time & Seedling Phototropism/Gravitropism',
    subtopics: [
      'Homeostasis, Negative Feedback & Reflex Arc (Stimulus→Receptor→Sensory→Relay→Motor→Effector)',
      'Triple Only: Brain regions (Cerebral cortex, Cerebellum, Medulla) & MRI/Electrode study',
      'Triple Only: The Eye (Retina, Optic nerve, Iris, Ciliary muscles & Suspensory ligaments accommodation, Myopia/Hyperopia)',
      'Blood Glucose: Insulin & Higher Glucagon (Glycogen ↔ Glucose), Type 1 vs Type 2 Diabetes',
      'Triple/Higher: Kidney Osmoregulation, Deamination (amino acids→ammonia→urea), ADH & Dialysis vs Transplant',
      'Menstrual Cycle (FSH, LH, Oestrogen, Progesterone), Contraception & Higher IVF / Thyroxine / Adrenaline',
      'Triple/Higher: Plant hormones (Auxin phototropism/gravitropism, Gibberellins, Ethene)'
    ],
    summary:
      'Paper 2 Topic 5 is arguably the densest Higher/Triple Biology module: mastering the eye accommodation reflex, opposing hormone negative-feedback loops (Insulin/Glucagon, FSH/LH/Oestrogen, ADH, Thyroxine), and auxin tropisms.',
    keyPoints: [
      'Eye Accommodation for NEAR objects: Ciliary muscles CONTRACT → Suspensory ligaments LOOSEN → Lens becomes THICKER & more curved → refracts light rays strongly onto retina.',
      'Blood Glucose Negative Feedback: High glucose → Pancreas secretes INSULIN → liver/muscles take up glucose & store as insoluble GLYCOGEN. Low glucose (Higher) → Pancreas secretes GLUCAGON → glycogen broken down into glucose.',
      'Kidney & ADH (Higher/Triple): Low water potential detected by brain → Pituitary releases MORE ADH → Kidney collecting ducts become MORE permeable → MORE water reabsorbed → small volume of concentrated urine.',
      'Menstrual Hormones (Higher): FSH matures egg & triggers Oestrogen; Oestrogen thickens uterus lining & inhibits FSH while triggering LH surge; LH triggers ovulation (day 14); Progesterone maintains lining and inhibits FSH/LH.'
    ],
    formulasOrQuotes: [
      'Near focus: Ciliary Contract → Ligaments Loosen → Lens Thick',
      'Glycogen (stored) ⇄ Glucose (blood) via Insulin (down) / Glucagon (up)',
      'Auxin: accumulates on shaded/lower side; stimulates elongation in SHOOTS, INHIBITS elongation in ROOTS!'
    ],
    workedExample: {
      title: 'ADH Negative Feedback After Sweating (Higher/Triple 6-Mark)',
      question: 'Explain how the body responds when blood water concentration becomes too low after a marathon.',
      solution:
        '1. Receptors in the hypothalamus/brain detect lower blood water content.\n2. The pituitary gland releases MORE ADH (anti-diuretic hormone) into the bloodstream.\n3. ADH increases the permeability of the kidney tubules (collecting ducts) to water.\n4. More water is selectively reabsorbed back into the blood by osmosis, producing a smaller volume of more concentrated urine until water levels return to normal.'
    },
    examinerPitfalls: [
      'Confusing GLYCOGEN (storage carbohydrate), GLUCAGON (pancreatic hormone), and GLUCOSE (monosaccharide sugar)!',
      'Saying ciliary muscles "pull" the lens tight — when ciliary muscles RELAX, suspensory ligaments are pulled TAUT (thin lens for distant vision).',
      'Saying auxin slows down shaded shoot cells — auxin MAKES shoot cells grow FASTER on the shaded side, whereas in ROOTS it slows the lower side!'
    ],
    keywords: ['homeostasis', 'reflex', 'synapse', 'eye', 'accommodation', 'myopia', 'hyperopia', 'insulin', 'glucagon', 'glycogen', 'diabetes', 'kidney', 'adh', 'dialysis', 'fsh', 'lh', 'oestrogen', 'auxin', 'gibberellin', 'thyroxine', 'adrenaline']
  },
  {
    id: 'bio-6-inheritance-evolution',
    subjectId: 'science-bio',
    topic: '6. Inheritance, Variation & Evolution (Paper 2)',
    paper: 'Paper 2 (8461/2H)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Sexual vs Asexual reproduction, Meiosis (4 genetically varied haploid gametes)',
      'DNA Structure, Genome & Triple Higher: Protein Synthesis (Transcription mRNA, Translation ribosomes, triplets/tRNA)',
      'Monohybrid Punnett squares, Polydactyly (dominant) vs Cystic Fibrosis (recessive), Sex inheritance (XX/XY)',
      'Genetic Engineering (Higher restriction enzymes & plasmid vector), Embryo screening & Cloning (Tissue culture, Cuttings, Embryo transplants, Adult cell cloning)',
      'Darwin Natural Selection, Triple Wallace Speciation, Mendel genetics & Antibiotic resistance (MRSA)',
      'Fossils, Extinction & Woese 3-Domain Classification'
    ],
    summary:
      'Topic 6 covers meiosis vs mitosis, full Higher molecular genetics (mRNA transcription, ribosome translation, mutations), genetic engineering steps, and Darwin-Wallace speciation.',
    keyPoints: [
      'Protein Synthesis (Triple Higher): In the nucleus, DNA unzips and a complementary mRNA template is copied (Transcription). mRNA leaves to a ribosome. Carrier molecules (tRNA) bring specific amino acids matching every 3 bases (triplet codon) in order (Translation), folding into a unique active-site protein.',
      'Genetic Engineering (Higher): (1) Desired gene (e.g. insulin) cut from human DNA using ENZYMES, (2) Plasmid vector cut from bacteria using same enzymes, (3) Gene inserted into plasmid vector, (4) Modified plasmid transferred into host bacteria at early stage so cells develop desired characteristic.',
      'Speciation (Triple): Geographical isolation separates two populations → different environmental selection pressures & mutations occur → advantageous alleles selected & passed on over generations → populations diverge so much they can NO LONGER interbreed to produce FERTILE offspring.'
    ],
    formulasOrQuotes: [
      'Meiosis: 1 diploid cell (2n=46) → 4 genetically unique haploid gametes (n=23)',
      'Polydactyly = Dominant allele (D)  |  Cystic Fibrosis = Recessive allele (c)',
      'Speciation endpoint: Cannot interbreed to produce FERTILE offspring'
    ],
    workedExample: {
      title: 'How Mutations Affect Enzyme Function (Higher 4-Mark)',
      question: 'Explain how a single DNA base mutation in a coding region can stop an enzyme functioning.',
      solution:
        '1. A mutation alters the sequence of DNA nucleotide bases, changing a 3-base mRNA codon.\n2. During translation at the ribosome, a different amino acid may be inserted into the polypeptide chain.\n3. This changes how the protein folds, altering the 3D shape of the enzyme’s active site so the substrate can no longer bind.'
    },
    examinerPitfalls: [
      'Saying bacteria "become immune" to antibiotics — organisms do NOT become immune; they acquire RANDOM MUTATIONS conferring RESISTANCE!',
      'Saying "they evolve to survive because they need to" (Lamarckian trap!) — mutations arise RANDOMLY before selection!',
      'Forgetting "fertile" in the definition of two separate species.'
    ],
    keywords: ['meiosis', 'dna', 'protein synthesis', 'transcription', 'translation', 'punnett', 'cystic fibrosis', 'polydactyly', 'genetic engineering', 'plasmid', 'cloning', 'evolution', 'speciation', 'wallace', 'antibiotic resistance', 'woese']
  },
  {
    id: 'bio-7-ecology',
    subjectId: 'science-bio',
    topic: '7. Ecology, Trophic Levels & Biodiversity (Paper 2)',
    paper: 'Paper 2 (8461/2H)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'Practicals 9–10: Quadrats/Transects & Temperature Decay of Milk (Bio Only)',
    subtopics: [
      'Communities, Interdependence, Abiotic vs Biotic factors & Extremophiles',
      'Sampling: Random Quadrats & Line/Belt Transects (Mean, Mode, Median)',
      'Carbon Cycle, Water Cycle & Triple Decay Conditions (O₂, Moisture, Warmth)',
      'Biodiversity, Waste/Peat bog/Deforestation & Global Warming impacts',
      'Triple Only: Trophic Levels, Pyramids of Biomass & Biomass Transfer Efficiency (~10%)',
      'Triple Only: Food Security, Intensive farming, Sustainable fishing & Biotechnology (Mycoprotein Fusarium)'
    ],
    summary:
      'Topic 7 examines quantitative field sampling, biogeochemical cycles, and Triple-only trophic pyramids + sustainable food production (why short food chains & limiting livestock movement maximise biomass efficiency).',
    keyPoints: [
      'Random sampling (estimating population across field): use random number generator coordinates for quadrats. Systematic sampling (investigating change across environmental gradient like shade): use a belt transect at fixed intervals.',
      'Why only ~10% of biomass passes from one trophic level to the next: (1) Not all organism parts are eaten/digested (faeces), (2) Large amounts lost as CO₂/water during respiration for movement & thermoregulation, (3) Urea excreted in urine.',
      'Mycoprotein (Quorn): grown using fungus Fusarium in fermenters fed glucose syrup under AEROBIC conditions.'
    ],
    formulasOrQuotes: [
      'Estimated Population = Mean per Quadrat × (Total Area ÷ Quadrat Area)',
      'Biomass Efficiency (%) = (Biomass transferred to next level ÷ Biomass available at previous level) × 100'
    ],
    workedExample: {
      title: 'Trophic Biomass Efficiency Calculation (Triple)',
      question: 'Grass contains 18,400 kJ/m² of biomass energy. Rabbits eating the grass store 1,656 kJ/m². Calculate percentage transfer efficiency.',
      solution:
        'Efficiency = (1,656 ÷ 18,400) × 100 = 9.0%.'
    },
    examinerPitfalls: [
      'Saying energy "gets used up by the Sun" — biomass/energy is transferred to surroundings as thermal energy via respiration and excreted waste.',
      'Confusing quadrat random sampling (estimating total number) with transect line sampling (measuring change along a gradient).'
    ],
    keywords: ['ecology', 'quadrat', 'transect', 'biodiversity', 'carbon cycle', 'decay', 'trophic level', 'biomass', 'mycoprotein', 'fusarium', 'food security', 'peat bog']
  },
  {
    id: 'bio-practicals',
    subjectId: 'science-bio',
    topic: 'Biology Required Practicals (1–10)',
    paper: 'Paper 1 (1–6) & Paper 2 (7–10)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'All 10 AQA 8461 Biology Required Practicals',
    subtopics: [
      'RP1 Microscopy: onion epidermis + iodine stain + calibration',
      'RP2 Microbiology (Triple): sterile agar, inoculating loop flame, lid taped (not sealed!) at 25°C',
      'RP3 Osmosis: potato cylinders in sucrose gradient, % mass change, isotonic x-intercept',
      'RP4 Food Tests: Iodine, Benedict’s (heat), Biuret, Sudan III/Ethanol',
      'RP5 Enzymes: Amylase + starch + iodine spotting tile across pH buffers',
      'RP6 Photosynthesis: Elodea pondweed + NaHCO₃, LED lamp (low heat!), distance d',
      'RP7 Reaction Time: ruler drop test, distance → reaction time table',
      'RP8 Plant Responses (Triple): seedlings in dark vs unidirectional light/gravity clinostat',
      'RP9 Field Investigations: random quadrats vs line transects',
      'RP10 Decay (Triple): lipase + milk + phenolphthalein indicator (pink→colourless) across temperatures'
    ],
    summary:
      'At least 15% of all AQA GCSE marks evaluate experimental variables (Independent, Dependent, Control), validity, % change calculations, and error sources from these 10 Required Practicals.',
    keyPoints: [
      'RP2 Microbiology: incubate school plates at max 25°C (prevents growth of human pathogens at 37°C) and tape lid partially (allows oxygen in, prevents anaerobic pathogen growth).',
      'RP3 Osmosis: ALWAYS compute PERCENTAGE change in mass = ((Final − Initial) / Initial) × 100 because initial potato masses differ! Where % change curve crosses x-axis (0% change) = isotonic sugar concentration inside potato cells.',
      'RP6 Photosynthesis: use LED lamp or heat shield so temperature does not change; add sodium hydrogen carbonate (NaHCO₃) so CO₂ is in excess.'
    ],
    formulasOrQuotes: [
      '% Change in Mass = [(Final − Initial) ÷ Initial] × 100',
      'RP2 Max Temp = 25°C  |  RP10 Lipase indicator = Cresol red / Phenolphthalein (alkaline pink → acidic colourless)'
    ],
    workedExample: {
      title: 'Why Osmosis Uses Percentage Change in Mass',
      question: 'Why must potato cylinders be dried with paper towel and their mass changes converted to percentage change?',
      solution:
        '1. Blotting removes excess external water droplets that would falsely inflate final mass.\n2. Potato cylinders cannot easily be cut to identical starting masses; percentage change allows a fair comparison across different initial masses.'
    },
    examinerPitfalls: [
      'Plotting raw mass change instead of % mass change when potato initial masses vary.',
      'Forgetting to put test tubes in a water bath for 5–10 minutes to EQUILIBRATE temperature BEFORE mixing enzyme and substrate in RP5 & RP10!'
    ],
    keywords: ['required practical', 'osmosis practical', 'amylase', 'pondweed', 'microbiology', 'quadrat', 'milk decay', 'isotonic']
  },

  // =========================================================
  // AQA CHEMISTRY (8462 HIGHER TRIPLE) — 11 MODULES
  // =========================================================
  {
    id: 'chem-1-atomic-periodic',
    subjectId: 'science-chem',
    topic: '1. Atomic Structure & The Periodic Table (Paper 1)',
    paper: 'Paper 1 (8462/1H)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Elements, Compounds, Mixtures & Separation (Filtration, Crystallisation, Distillation, Chromatography)',
      'History of the Atom: Dalton → Thomson Plum Pudding → Rutherford Gold Foil → Bohr → Chadwick Neutrons',
      'Subatomic particles (p⁺=+1, n⁰=0, e⁻=−1), Isotopes & Relative Atomic Mass A_r',
      'Mendeleev’s Periodic Table (gaps + atomic weights vs modern atomic number)',
      'Group 0 Noble Gases, Group 1 Alkali Metals & Group 7 Halogens reactivity trends',
      'Triple Only: Transition Metals (catalysts, coloured ions, variable charges, hard/dense)'
    ],
    summary:
      'Topic 1 traces atomic structure and explains periodic reactivity trends via outer-shell distance, shielding, and nuclear attraction — plus Triple Transition Metal properties.',
    keyPoints: [
      'Group 1 (Li→Na→K) becomes MORE reactive down the group: atoms get larger with more shells → more electron shielding → outer electron is further from nucleus and less strongly attracted → lost MORE easily.',
      'Group 7 (F→Cl→Br→I) becomes LESS reactive down the group (and melting/boiling points INCREASE!): larger atoms have more shielding and weaker nuclear pull, making it HARDER to gain an incoming outer electron.',
      'Halogen displacement: A more reactive halogen displaces a less reactive halide ion from aqueous salt (e.g. Cl₂ + 2KBr → 2KCl + Br₂).'
    ],
    formulasOrQuotes: [
      'A_r = [(%₁ × Mass₁) + (%₂ × Mass₂)] ÷ 100',
      'Group 1 reactivity ↑ down group (lose e⁻ easier) | Group 7 reactivity ↓ down group (gain e⁻ harder)'
    ],
    workedExample: {
      title: 'Relative Atomic Mass from Isotopes',
      question: 'Boron consists of 20% Boron-10 and 80% Boron-11. Calculate A_r of Boron.',
      solution:
        'A_r = [(20 × 10) + (80 × 11)] / 100 = (200 + 880) / 100 = 1080 / 100 = 10.8.'
    },
    examinerPitfalls: [
      'Mixing up why Group 1 gets MORE reactive down the group while Group 7 gets LESS reactive — state clearly whether an electron is LOST (metals) or GAINED (halogens)!',
      'Forgetting Rutherford’s alpha-scattering experiment proved mass is concentrated in a tiny positive nucleus (most particles went straight through = mostly empty space).'
    ],
    keywords: ['atom', 'isotope', 'relative atomic mass', 'rutherford', 'bohr', 'group 1', 'alkali', 'halogen', 'group 7', 'noble gas', 'transition metal', 'distillation']
  },
  {
    id: 'chem-2-bonding-nanoparticles',
    subjectId: 'science-chem',
    topic: '2. Bonding, Structure & Nanoparticles (Paper 1)',
    paper: 'Paper 1 (8462/1H)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Ionic bonding (dot-and-cross), giant ionic lattices & conductivity when molten/aqueous',
      'Simple covalent molecules (low MP/BP due to weak INTERMOLECULAR forces!)',
      'Giant covalent structures: Diamond (4 bonds), Graphite (3 bonds + delocalised e⁻), Silica, Graphene & Fullerenes (C₆₀/nanotubes)',
      'Metallic bonding (positive metal ions + sea of delocalised electrons) & Alloys',
      'Polymers & State symbols + Higher limitations of particle diagrams',
      'Triple Only: Nanoparticles (1–100 nm) & Surface Area : Volume ratio scaling'
    ],
    summary:
      'Examiners award marks based on exact phrasing of INTER-particle forces vs INTRA-molecular bonds. Simple covalent substances melt at low temperatures because weak intermolecular forces break — NEVER covalent bonds!',
    keyPoints: [
      'Graphite conducts electricity & is slippery: each carbon forms ONLY 3 covalent bonds, leaving 1 delocalised electron per atom to carry charge, and hexagonal layers slide because there are NO covalent bonds between layers.',
      'Ionic solids do NOT conduct when solid (ions fixed in lattice) — they conduct ONLY when molten or dissolved in water so ions are FREE TO MOVE and carry charge.',
      'Alloys are harder than pure metals because different-sized foreign atoms distort regular metallic layers, preventing layers sliding over each other.',
      'Nanoparticles (Triple): 1–100 nm. As side length decreases by factor 10, Surface-Area-to-Volume ratio increases by factor 10 (tiny quantities make great catalysts/sunscreens!).'
    ],
    formulasOrQuotes: [
      'Cube of side L: Surface Area = 6L², Volume = L³ → SA:V = 6 / L',
      '1 nanometre (nm) = 1 × 10⁻⁹ m'
    ],
    workedExample: {
      title: 'Why Methane Boils at −161°C While Diamond Melts Above 3500°C (6-Mark)',
      question: 'Explain the huge melting point difference between methane (CH₄) and diamond in terms of structure and bonding.',
      solution:
        '• Methane consists of small simple covalent molecules. Although covalent bonds inside CH₄ are strong, boiling only requires overcoming the WEAK intermolecular forces between molecules, taking very little energy.\n• Diamond is a giant covalent lattice where every carbon atom forms 4 strong covalent bonds throughout the crystal. Breaking millions of strong covalent bonds requires huge thermal energy.'
    },
    examinerPitfalls: [
      'Saying "covalent bonds break when water/methane boils" — INSTANT mark loss! Intermolecular forces break!',
      'Saying "electrons carry charge through molten NaCl" — in ionic electrolytes, IONS move and carry charge!'
    ],
    keywords: ['ionic', 'covalent', 'metallic', 'alloy', 'intermolecular', 'diamond', 'graphite', 'graphene', 'fullerene', 'nanoparticle', 'surface area', 'delocalised']
  },
  {
    id: 'chem-3-quantitative',
    subjectId: 'science-chem',
    topic: '3. Quantitative Chemistry, Moles & Titrations (Paper 1)',
    paper: 'Paper 1 (8462/1H)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Conservation of mass & Apparent mass changes involving gases',
      'Relative Formula Mass M_r & Uncertainty (Range / 2)',
      'Higher Only: Moles (n = m / M_r), Avogadro Constant (6.02 × 10²³ mol⁻¹) & Balancing equations from reacting masses',
      'Higher Only: Limiting Reactants & Excess calculations',
      'Concentration (g/dm³ & Higher mol/dm³) + Triple Volumetric Titration calculations',
      'Triple Only: Percentage Yield, Atom Economy & Molar Gas Volume (24 dm³ at RTP)'
    ],
    summary:
      'Topic 3 is the mathematical powerhouse of GCSE Chemistry Higher: stoichiometry via moles, identifying limiting reactants, acid-alkali titration ratios (n = C × V), atom economy, and RTP gas volumes.',
    keyPoints: [
      'Golden Rule of Volume Conversion: 1 dm³ = 1,000 cm³. Always divide cm³ by 1,000 BEFORE computing n = C × V!',
      'Limiting reactant check: calculate moles of BOTH reactants and divide by their balancing coefficients; the smaller ratio is the LIMITING REACTANT (determines max product!).',
      'Atom Economy vs Percentage Yield (Triple): High Atom Economy reduces waste & improves sustainability (desired Mr ÷ sum of all reactants Mr × 100); Percentage Yield measures reaction completeness / side reactions / losses during transfer.',
      'Avogadro Gas Law (Triple Higher): 1 mole of ANY gas occupies 24 dm³ at Room Temperature and Pressure (20°C, 1 atm).'
    ],
    formulasOrQuotes: [
      'Moles n = Mass (g) ÷ M_r  |  1 mol = 6.02 × 10²³ particles',
      'Moles in solution: n = Concentration (mol/dm³) × Volume (dm³)',
      'Gas Volume (at RTP): Volume (dm³) = Moles × 24',
      '% Yield = (Actual ÷ Theoretical) × 100  |  % Atom Economy = (Desired Mr ÷ Total Reactants Mr) × 100'
    ],
    workedExample: {
      title: 'Acid-Alkali Titration Calculation (Triple Higher)',
      question: '25.0 cm³ of NaOH solution is neutralised by 20.0 cm³ of 0.50 mol/dm³ H₂SO₄. Reaction: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. Find the concentration of NaOH in mol/dm³.',
      solution:
        '1. Moles of H₂SO₄: n = C × V = 0.50 × (20.0 ÷ 1000) = 0.010 mol.\n2. Molar ratio H₂SO₄ : NaOH = 1 : 2 → Moles NaOH = 0.010 × 2 = 0.020 mol.\n3. Concentration of NaOH = n ÷ V = 0.020 ÷ (25.0 ÷ 1000) = 0.020 ÷ 0.025 = 0.80 mol/dm³.'
    },
    examinerPitfalls: [
      'Forgetting to divide cm³ by 1,000 in titrations — gives an answer 1,000× too large!',
      'Ignoring stoichiometric ratios (e.g. forgetting the 2 in 2NaOH + H₂SO₄)!',
      'Using % yield when % atom economy was asked (check whether experimental actual mass is given!).'
    ],
    keywords: ['mole', 'moles', 'avogadro', 'limiting reactant', 'titration', 'concentration', 'dm3', 'yield', 'atom economy', 'gas volume', '24 dm3', 'uncertainty']
  },
  {
    id: 'chem-4-chemical-changes',
    subjectId: 'science-chem',
    topic: '4. Chemical Changes & Electrolysis (Paper 1)',
    paper: 'Paper 1 (8462/1H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practicals 1–3: Soluble Salts, Neutralisation Titration & Electrolysis',
    subtopics: [
      'Reactivity Series, Metal Extraction (Carbon reduction vs Electrolysis) & Higher Redox OILRIG ionic/half-equations',
      'Reactions of Acids with Metals, Metal Oxides, Metal Hydroxides (Alkalis) & Metal Carbonates',
      'Making pure dry soluble crystals (excess base, filter, evaporate, crystallise)',
      'pH Scale, Neutralisation (H⁺ + OH⁻ → H₂O) & Higher: Strong vs Weak Acids (and concentrated vs dilute!)',
      'Electrolysis of Molten Ionic Compounds (Aluminium / Cryolite extraction)',
      'Electrolysis of Aqueous Solutions & Higher Half-Equations (Anode & Cathode)'
    ],
    summary:
      'Topic 4 mixes quantitative pH theory (strong/weak ionisation and powers of 10), acid-salt syntheses, and electrochemical redox half-equations for aqueous and molten electrolysis.',
    keyPoints: [
      'OILRIG (Higher): Oxidation Is Loss of electrons; Reduction Is Gain of electrons. Positive ions move to CATHODE (−) and gain electrons (Reduction); negative ions move to ANODE (+) and lose electrons (Oxidation).',
      'Strong vs Weak Acid (Higher): Strong acids (HCl, HNO₃, H₂SO₄) COMPLETELY ionise in water; Weak acids (ethanoic, citric, carbonic) only PARTIALLY ionise in a reversible equilibrium. Each pH unit DROP = 10× INCREASE in [H⁺] ion concentration!',
      'Aluminium extraction: Al₂O₃ dissolved in molten CRYOLITE to lower melting point (~950°C vs >2000°C), saving huge electrical energy costs; Carbon anodes burn away reacting with O₂ to form CO₂ so must be regularly replaced.',
      'Aqueous electrolysis rules: Cathode makes H₂ unless metal < H (Cu, Ag, Au); Anode makes Halogen (Cl₂/Br₂/I₂) if halide present, otherwise O₂ (4OH⁻ → O₂ + 2H₂O + 4e⁻).'
    ],
    formulasOrQuotes: [
      'pH drop by n units ⇒ [H⁺] concentration multiplies by 10ⁿ',
      'Aqueous Anode Oxygen Half-Equation: 4OH⁻ → O₂ + 2H₂O + 4e⁻  (or 4OH⁻ − 4e⁻ → O₂ + 2H₂O)',
      'Neutralisation Ionic Equation: H⁺(aq) + OH⁻(aq) → H₂O(l)'
    ],
    workedExample: {
      title: 'Strong vs Dilute Acids & pH Change (Higher)',
      question: 'Explain why ethanoic acid (0.1 mol/dm³) has a higher pH than hydrochloric acid (0.1 mol/dm³), and calculate the pH change if [H⁺] increases by a factor of 1000.',
      solution:
        '1. Both have the same concentration, but HCl is a strong acid (completely ionises in water) while ethanoic acid is a weak acid (only partially ionises).\n2. Therefore HCl produces a higher concentration of H⁺(aq) ions, giving a lower pH.\n3. Since each 10× rise in [H⁺] lowers pH by 1 unit, a 1000× (10³) increase decreases pH by 3 units.'
    },
    examinerPitfalls: [
      'Confusing "strong" (extent of ionisation) with "concentrated" (moles of acid per dm³) — you can have a dilute strong acid or concentrated weak acid!',
      'Writing wrong half-equation signs at anode/cathode — electrons appear on the LEFT for Reduction (cathode) and RIGHT for Oxidation (anode).'
    ],
    keywords: ['reactivity series', 'redox', 'oilrig', 'half equation', 'acid', 'salt', 'strong acid', 'weak acid', 'ph', 'electrolysis', 'cryolite', 'anode', 'cathode', 'brine']
  },
  {
    id: 'chem-5-energy-changes',
    subjectId: 'science-chem',
    topic: '5. Energy Changes & Chemical Cells (Paper 1)',
    paper: 'Paper 1 (8462/1H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practical 4: Investigating Temperature Changes in Reacting Solutions',
    subtopics: [
      'Exothermic (ΔH < 0, surroundings heat up) vs Endothermic (ΔH > 0, surroundings cool down)',
      'Reaction Profile Diagrams (Activation Energy E_a & Overall Energy Change)',
      'Higher Only: Bond Energy Calculations (ΔH = Σ Bonds Broken − Σ Bonds Made)',
      'Triple Only: Chemical Cells (potential difference depends on metal reactivity difference), Batteries (rechargeable vs non-rechargeable)',
      'Triple & Higher: Hydrogen-Oxygen Fuel Cells & Half-Equations'
    ],
    summary:
      'Topic 5 treats chemical reactions as energy transfers through bond breaking (endothermic) and bond making (exothermic), plus Triple hydrogen fuel cell electrochemistry.',
    keyPoints: [
      'Bond breaking is ALWAYS ENDOTHERMIC (requires energy); bond formation is ALWAYS EXOTHERMIC (releases energy).',
      'If energy released forming new bonds EXCEEDS energy absorbed breaking reactant bonds, ΔH is NEGATIVE → overall EXOTHERMIC reaction.',
      'Hydrogen Fuel Cell (Triple Higher): Only product is water (zero CO₂ tailpipe emissions), runs continuously with fuel supply; disadvantages include high-pressure explosive H₂ storage and fossil fuels often used to make H₂ via steam reforming/electrolysis.'
    ],
    formulasOrQuotes: [
      'ΔH = Σ(Bond Energies Broken in Reactants) − Σ(Bond Energies Made in Products)',
      'Fuel Cell Overall: 2H₂ + O₂ → 2H₂O | Higher Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻ | Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻'
    ],
    workedExample: {
      title: 'Bond Energy Calculation (Higher 3-Mark)',
      question: 'H₂ + Cl₂ → 2HCl. Given bond energies: H–H = 436, Cl–Cl = 242, H–Cl = 431 kJ/mol. Calculate ΔH.',
      solution:
        '1. Energy to break reactant bonds = 436 + 242 = 678 kJ/mol.\n2. Energy released forming 2 H–Cl bonds = 2 × 431 = 862 kJ/mol.\n3. ΔH = Broken − Made = 678 − 862 = −184 kJ/mol (Exothermic).'
    },
    examinerPitfalls: [
      'Reversing the formula to Made − Broken (gets the wrong sign!). Always BROKEN − MADE.',
      'Forgetting stoichiometric multipliers (e.g. only counting ONE H–Cl bond instead of TWO!).'
    ],
    keywords: ['exothermic', 'endothermic', 'activation energy', 'reaction profile', 'bond energy', 'chemical cell', 'battery', 'fuel cell', 'hydrogen']
  },
  {
    id: 'chem-6-rates-equilibrium',
    subjectId: 'science-chem',
    topic: '6. Rate & Extent of Chemical Change (Paper 2)',
    paper: 'Paper 2 (8462/2H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practical 5: Investigating Effect of Concentration on Rate of Reaction',
    subtopics: [
      'Mean Rate of Reaction & Higher: Drawing Tangents to find Instantaneous Rate',
      'Collision Theory (Frequency of collisions + Activation Energy E_a)',
      '5 Factors: Temperature, Concentration, Pressure (gas), Surface Area, Catalysts',
      'Reversible Reactions & Dynamic Equilibrium (forward rate = backward rate in closed system)',
      'Higher Only: Le Chatelier’s Principle (Concentration, Temperature & Pressure equilibrium shifts)'
    ],
    summary:
      'Paper 2 begins with Collision Theory kinetics and Le Chatelier’s Principle — predicting how industrial equilibrium yields respond to changes in temperature, pressure, and concentration.',
    keyPoints: [
      'Le Chatelier’s Principle (Higher): If a system at equilibrium is subjected to a change, the equilibrium shifts to OPPOSE the change:',
      '• Increase Pressure (gases): shifts to the side with FEWER moles of gas molecules.',
      '• Increase Temperature: shifts in the ENDOTHERMIC direction to absorb excess heat (reducing exothermic yield!).',
      '• Catalyst: speeds up BOTH forward and reverse rates EQUALLY → equilibrium reached FASTER, yield unchanged!'
    ],
    formulasOrQuotes: [
      'Mean Rate = Quantity of reactant used (or product formed) ÷ Time taken',
      'Instantaneous Rate = Gradient (Δy / Δx) of Tangent drawn at time t'
    ],
    workedExample: {
      title: 'Applying Le Chatelier’s Principle (Higher 4-Mark)',
      question: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ/mol (exothermic forward). Predict how increasing pressure AND increasing temperature affect ammonia yield.',
      solution:
        '• Increasing pressure: 4 gas moles on left vs 2 gas moles on right. Equilibrium shifts RIGHT to the side with fewer gas moles → ammonia yield INCREASES.\n• Increasing temperature: Forward is exothermic, so reverse is endothermic. System shifts LEFT in the endothermic direction to oppose heating → ammonia yield DECREASES.'
    },
    examinerPitfalls: [
      'Explaining rate increases via "more collisions" without saying "more FREQUENT collisions" or "more collisions per second"!',
      'Saying increasing temperature only speeds up the endothermic reaction — it speeds up BOTH directions, just speeds up the endothermic one MORE.'
    ],
    keywords: ['rate', 'collision theory', 'catalyst', 'tangent', 'reversible', 'equilibrium', 'le chatelier', 'pressure', 'temperature']
  },
  {
    id: 'chem-7-organic',
    subjectId: 'science-chem',
    topic: '7. Organic Chemistry: Alkanes, Alkenes & Polymers (Paper 2)',
    paper: 'Paper 2 (8462/2H)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Crude Oil, Fractional Distillation (viscosity, boiling point, flammability) & Complete/Incomplete Combustion',
      'Cracking (Catalytic & Steam cracking): long alkane → shorter alkane + alkene',
      'Alkanes (C_nH_{2n+2}) vs Triple Alkenes (C_nH_{2n}, unsaturated C=C, bromine water decolorises orange→colourless)',
      'Triple Only: Reactions of Alkenes (addition of H₂, H₂O steam, Halogens)',
      'Triple Only: Alcohols (-OH), Carboxylic Acids (-COOH weak acids) & Esters (Ethyl Ethanoate -COO-)',
      'Triple Only: Addition Polymerisation vs Higher Condensation Polymerisation (Diols + Dicarboxylic acids + H₂O), Amino Acids & DNA'
    ],
    summary:
      'Organic Chemistry has a massive Triple-Science component: functional group homologous series (Alkenes, Alcohols, Carboxylic acids, Esters) and Higher condensation polymerisation.',
    keyPoints: [
      'Addition polymerisation: ONE alkene monomer type opens its C=C double bond to form a long chain with NO small-molecule byproduct.',
      'Condensation polymerisation (Triple Higher): TWO monomers with two functional groups each (e.g. a diol + a dicarboxylic acid) react to form a polyester PLUS a small molecule like WATER (H₂O) lost at every ester link!',
      'Carboxylic acids (-COOH) react with carbonates to fizz CO₂, and are WEAK acids (partially ionised, higher pH than equimolar HCl).',
      'Amino acids contain BOTH an amine group (-NH₂) and carboxylic acid group (-COOH), polymerising into polypeptides/proteins + water.'
    ],
    formulasOrQuotes: [
      'Alkanes: C_n H_{2n+2}  |  Alkenes: C_n H_{2n}  |  Alcohols: C_n H_{2n+1}OH',
      'Esterification: Alcohol + Carboxylic Acid ⇌ Ester + Water (H₂SO₄ catalyst)',
      'Bromine Water Test: Orange → Colourless indicates unsaturated C=C bond'
    ],
    workedExample: {
      title: 'Drawing Repeating Units for Addition vs Condensation Polymers',
      question: 'State two key structural differences between addition polymerisation and condensation polymerisation.',
      solution:
        '1. Addition uses monomers with a C=C double bond and forms ONLY the polymer; condensation typically uses two different monomers each carrying two functional groups (or an amino acid) and eliminates a small molecule such as H₂O.\n2. Addition polymers have the exact empirical formula as their monomer; condensation polymer chains have lost atoms into the byproduct.'
    },
    examinerPitfalls: [
      'Saying bromine water goes "clear" instead of "COLOURLESS" (clean water is clear even when coloured orange!).',
      'Forgetting the trailing continuation bonds passing THROUGH the square brackets [ ] and subscript n in polymer repeating units.'
    ],
    keywords: ['organic', 'alkane', 'alkene', 'cracking', 'fractional distillation', 'bromine water', 'alcohol', 'carboxylic acid', 'ester', 'polymer', 'condensation', 'amino acid', 'dna']
  },
  {
    id: 'chem-8-chemical-analysis',
    subjectId: 'science-chem',
    topic: '8. Chemical Analysis & Ion Tests (Paper 2)',
    paper: 'Paper 2 (8462/2H)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'Practicals 6–7: Paper Chromatography (R_f) & Identifying Ions (Chem Only)',
    subtopics: [
      'Pure substances (sharp MP/BP) vs Formulations (carefully measured mixtures)',
      'Paper Chromatography (Mobile vs Stationary phase) & R_f = distance spot / distance solvent',
      'Gas tests: Hydrogen (lit splint→squeaky pop), Oxygen (glowing splint→relights), CO₂ (limewater→milky), Chlorine (damp blue litmus→red then bleached white)',
      'Triple Only Flame Tests: Li⁺ (crimson), Na⁺ (yellow), K⁺ (lilac), Ca²⁺ (orange-red), Cu²⁺ (green)',
      'Triple Only NaOH Cation Precipitates: Ca²⁺/Mg²⁺/Al³⁺ (white — Al(OH)₃ dissolves in excess!), Cu²⁺ (blue), Fe²⁺ (green), Fe³⁺ (brown)',
      'Triple Only Anions: Carbonates (+acid→CO₂), Halides (+HNO₃+AgNO₃: Cl⁻ white, Br⁻ cream, I⁻ yellow), Sulfates (+HCl+BaCl₂→white BaSO₄)',
      'Triple Only Instrumental Analysis: Flame Emission Spectroscopy (fast, accurate, sensitive line spectra)'
    ],
    summary:
      'Topic 8 pairs practical chromatography calculations with the Triple Chemistry ion-identification toolkit and Flame Emission Spectroscopy.',
    keyPoints: [
      'Chromatography: R_f value is ALWAYS ≤ 1 because the solute spot cannot overtake the solvent front! Draw baseline in PENCIL (insoluble) so ink doesn’t run.',
      'Aluminium Al³⁺ vs Ca²⁺ / Mg²⁺ with NaOH: all three form WHITE precipitates initially, ONLY Aluminium hydroxide dissolves back into a colourless solution when EXCESS NaOH is added!',
      'Why acidify with nitric acid (HNO₃) before adding Silver Nitrate for halides? Removes carbonate/hydroxide impurities that would also form false white precipitates!',
      'Flame Emission Spectroscopy (Triple): intensity of line spectrum determines concentration; exact wavelengths identify unknown metal ions even in mixtures (where flame tests mask each other).'
    ],
    formulasOrQuotes: [
      'R_f = Distance moved by substance ÷ Distance moved by solvent (0 < R_f ≤ 1)',
      'Halides + AgNO₃(aq): Cl⁻ = White | Br⁻ = Cream | I⁻ = Yellow',
      'Sulfates + BaCl₂(aq) + HCl(aq) → White BaSO₄ precipitate'
    ],
    workedExample: {
      title: 'Identifying an Unknown Ionic Solid (Triple 4-Mark)',
      question: 'Salt X burns with a lilac flame. Dissolving X and adding dilute HNO₃ followed by AgNO₃ gives a yellow precipitate. Identify X.',
      solution:
        '• Lilac flame test confirms Potassium ions (K⁺).\n• Acidified Silver Nitrate giving a yellow precipitate confirms Iodide ions (I⁻).\n• Therefore Salt X is Potassium Iodide (KI).'
    },
    examinerPitfalls: [
      'Adding HYDROCHLORIC acid (HCl) instead of NITRIC acid (HNO₃) before AgNO₃ — adding HCl introduces Cl⁻ ions and guarantees a false positive white AgCl precipitate!',
      'Saying "flame test turns orange-red for Sodium" (Sodium is intense YELLOW; Calcium is orange-red).'
    ],
    keywords: ['chromatography', 'rf value', 'formulation', 'gas test', 'flame test', 'precipitate', 'hydroxide', 'halide', 'sulfate', 'carbonate', 'spectroscopy', 'ion test']
  },
  {
    id: 'chem-9-atmosphere',
    subjectId: 'science-chem',
    topic: '9. Chemistry of the Atmosphere (Paper 2)',
    paper: 'Paper 2 (8462/2H)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Early Earth Atmosphere (intense volcanic CO₂, H₂O vapor, N₂, minimal O₂) vs Modern (78% N₂, 21% O₂, 0.9% Ar, 0.04% CO₂)',
      'How CO₂ fell (oceans formed→dissolved CO₂→carbonate precipitates/limestone, photosynthesis, fossil fuels)',
      'Algae & Plants raising Oxygen via photosynthesis (2.7 billion years ago)',
      'Greenhouse Effect (Shortwave UV passes through; Longwave IR re-radiated & absorbed by CO₂, CH₄, H₂O)',
      'Global Climate Change evidence, peer review, Carbon Footprints & Pollutants (CO toxic/haemoglobin, Particulates global dimming, SO₂/NOₓ acid rain)'
    ],
    summary:
      'Topic 9 explores the 4.6-billion-year evolution of Earth’s atmosphere and accurately explains the electromagnetic-wavelength mechanism of the Greenhouse Effect and combustion pollutants.',
    keyPoints: [
      'Greenhouse mechanism (must mention WAVELENGTHS for full marks!): Short-wavelength solar radiation passes easily through atmosphere and warms Earth’s surface; Earth radiates LONG-WAVELENGTH infrared (thermal) radiation back out, which greenhouse gas bonds (CO₂, CH₄, H₂O) absorb and trap.',
      'Carbon Monoxide (CO) from incomplete combustion is colourless, odourless, and toxic because it binds irreversibly to haemoglobin, blocking oxygen transport.',
      'Sulfur impurities in fossil fuels form SO₂; high engine temperatures react atmospheric N₂ + O₂ to form NOₓ — BOTH cause acid rain and respiratory issues.'
    ],
    formulasOrQuotes: [
      'Modern Air: ~78% N₂, ~21% O₂, ~0.9% Ar, ~0.04% CO₂',
      'Greenhouse mechanism: Shortwave Solar In → Warmed Earth emits Longwave IR → Absorbed by CO₂/CH₄/H₂O'
    ],
    workedExample: {
      title: 'How Atmospheric CO₂ Dropped Over Geological Time (4-Mark)',
      question: 'State two processes that significantly reduced the percentage of CO₂ in Earth’s early atmosphere.',
      solution:
        '1. As Earth cooled, water vapour condensed into oceans; CO₂ dissolved in the ocean water and reacted to form soluble carbonates and insoluble sedimentary rocks (limestone CaCO₃) plus marine shells/skeletons.\n2. Photosynthetic algae and green plants evolved, absorbing CO₂ to make glucose and storing locked-up carbon in fossil fuels (coal, oil, natural gas).'
    },
    examinerPitfalls: [
      'Saying the Greenhouse Effect "bounces heat off the ozone layer" — FALSE! Ozone blocks UV, while greenhouse gases absorb longwave IR!',
      'Confusing Acid Rain (SO₂ & NOₓ) with Global Warming (CO₂ & CH₄) or Global Dimming (soot particulates).'
    ],
    keywords: ['atmosphere', 'volcanic', 'greenhouse', 'climate change', 'carbon footprint', 'carbon monoxide', 'acid rain', 'sulfur dioxide', 'particulates', 'global dimming']
  },
  {
    id: 'chem-10-using-resources',
    subjectId: 'science-chem',
    topic: '10. Using Resources, Haber Process & Fertilisers (Paper 2)',
    paper: 'Paper 2 (8462/2H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practical 8: Analysis and Purification of Water Samples (Distillation)',
    subtopics: [
      'Potable Water (rainwater filtration + sterilisation Cl₂/O₃/UV vs energy-heavy Desalination distillation/RO)',
      'Waste Water Sewage Treatment (screening, sedimentation sludge/effluent, aerobic/anaerobic digestion)',
      'Higher Only: Phytomining & Bioleaching for low-grade copper ores',
      'Life Cycle Assessments (LCAs), Recycling & Sustainability',
      'Triple Only: Corrosion/Rusting (Water + O₂), Sacrificial Protection (Zn/Mg) & Alloys (Bronze, Brass, Steel)',
      'Triple Only: Ceramics, Polymers (LD/HD poly(ethene), Thermosoftening vs Thermosetting) & Composites',
      'Triple & Higher: The Haber Process (450°C, 200 atm, Iron catalyst) & NPK Fertilisers'
    ],
    summary:
      'Topic 10 bridges environmental resource stewardship with Triple/Higher industrial chemistry: copper bio-extraction, corrosion prevention, materials science, and Haber compromise conditions.',
    keyPoints: [
      'Phytomining & Bioleaching (Higher): avoid open-cast mining of low-grade ores; plants absorb Cu compounds → burned to ash (phytomining), or bacteria make leachate solution (bioleaching) → copper extracted by scrap iron displacement or electrolysis.',
      'Sacrificial Protection (Triple): Coating iron with ZINC (galvanising) still prevents rusting even if scratched because Zinc is MORE reactive than Iron and oxidises preferentially!',
      'Haber Process Compromise Conditions (Triple Higher): N₂ + 3H₂ ⇌ 2NH₃ (exothermic forward). Low temperature gives higher equilibrium yield BUT too slow; 450°C is a COMPROMISE balancing acceptable yield with fast rate. 200 atm boosts BOTH rate and yield without dangerous/costly extreme containment.',
      'Thermosoftening polymers soften on heating (no cross-links between chains); Thermosetting polymers DO NOT melt on heating (strong covalent cross-links hold chains rigid).'
    ],
    formulasOrQuotes: [
      'Haber Process: N₂(g) + 3H₂(g) ⇌ 2NH₃(g)  |  Conditions: 450°C, 200 atm, Iron catalyst',
      'Rusting requires BOTH Water AND Oxygen (prevented by barrier OR more reactive sacrificial metal)',
      'NPK: Nitrogen (NH₄NO₃ / (NH₄)₂SO₄), Phosphorus (phosphate rock + acid), Potassium (KCl/K₂SO₄)'
    ],
    workedExample: {
      title: 'Haber Temperature Compromise Explained (Higher 4-Mark)',
      question: 'Since the Haber synthesis of ammonia is exothermic, why do factories operate at 450°C rather than 100°C?',
      solution:
        '1. By Le Chatelier’s principle, lower temperatures increase the equilibrium percentage yield of ammonia.\n2. However, at 100°C particle kinetic energy is too low and the rate of reaction would be uneconomically slow.\n3. 450°C represents a commercial compromise: acceptable yield obtained rapidly enough for profit.'
    },
    examinerPitfalls: [
      'Calling "potable water" "pure water" — potable water contains safe low levels of dissolved mineral ions; chemically pure water only contains H₂O!',
      'Saying Iron catalysts increase ammonia YIELD — catalysts ONLY increase the rate at which equilibrium is achieved!'
    ],
    keywords: ['potable water', 'desalination', 'sewage', 'phytomining', 'bioleaching', 'lca', 'rusting', 'galvanising', 'sacrificial protection', 'thermosetting', 'haber', 'npk', 'fertiliser']
  },
  {
    id: 'chem-practicals',
    subjectId: 'science-chem',
    topic: 'Chemistry Required Practicals (1–8)',
    paper: 'Paper 1 (1–4) & Paper 2 (5–8)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'All 8 AQA 8462 Chemistry Required Practicals',
    subtopics: [
      'RP1 Making Salts: warm sulfuric acid + EXCESS copper oxide, filter excess, gentle water bath crystallisation',
      'RP2 Titration (Triple): pipette 25.0 cm³ + phenolphthalein/methyl orange + burette dropwise near endpoint to concordant titres (≤0.1 cm³)',
      'RP3 Electrolysis: inert graphite electrodes, test anode/cathode gases with litmus & glowing/lit splints',
      'RP4 Temperature Changes: polystyrene cup + lid (insulation!) reacting acid + base',
      'RP5 Rates of Reaction: Sodium thiosulfate + HCl (disappearing cross) OR Mg + HCl gas syringe',
      'RP6 Chromatography: pencil baseline, solvent below baseline, compute R_f',
      'RP7 Identifying Ions (Triple): flame tests, NaOH precipitates, BaCl₂ sulfates, AgNO₃ halides',
      'RP8 Water Purification: pH check, dissolved solids via mass of evaporated dish, Liebig condenser distillation'
    ],
    summary:
      'Every Chemistry paper embeds method-writing 6-markers and experimental evaluation directly drawn from these 8 AQA Required Practicals.',
    keyPoints: [
      'RP1 Making Soluble Salts: Excess insoluble oxide/carbonate ensures ALL acid is fully reacted; filtering removes excess unreacted solid; gentle heating to crystallisation point leaves pure hydrated crystals.',
      'RP2 Titration: Swirl flask constantly, rinse funnel/tip, repeat until TWO CONCORDANT titres within 0.10 cm³ are obtained (exclude rough trial from mean!). Avoid universal indicator because it changes colour gradually instead of a sharp endpoint!',
      'RP5 Rates: Subjectivity error in "disappearing cross" (different eyes judge opacity differently) → improve using a light sensor/datalogger.'
    ],
    formulasOrQuotes: [
      'Concordant titres: within 0.10 cm³ of each other',
      'Polystyrene cup + lid reduces heat transfer to/from surroundings in RP4'
    ],
    workedExample: {
      title: 'Why Universal Indicator Is Never Used in Titrations (RP2)',
      question: 'Explain why phenolphthalein or methyl orange is used in acid-alkali titrations rather than Universal Indicator.',
      solution:
        'Universal indicator undergoes a continuous spectrum of gradual colour changes across pH 1–14, making the exact neutralisation point impossible to spot precisely. Phenolphthalein or methyl orange gives a single sudden, sharp colour change at the equivalence point.'
    },
    examinerPitfalls: [
      'Boiling dry in RP1 Making Salts — decomposes hydrated crystals; must evaporate partially then leave to crystallise!',
      'Including an anomalous or rough titre inside the mean titration volume calculation.'
    ],
    keywords: ['chemistry practical', 'making salts', 'titration practical', 'disappearing cross', 'thiosulfate', 'polystyrene cup', 'concordant']
  },

  // =========================================================
  // AQA PHYSICS (8463 HIGHER TRIPLE) — 9 MODULES
  // =========================================================
  {
    id: 'phys-1-energy',
    subjectId: 'science-phys',
    topic: '1. Energy Stores, Efficiency & Resources (Paper 1)',
    paper: 'Paper 1 (8463/1H)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'Practicals 1–2: Specific Heat Capacity & Thermal Insulation (Phys Only)',
    subtopics: [
      '8 Energy Stores (Kinetic, GPE, Elastic, Thermal, Chemical, Nuclear, Electrostatic, Magnetic) & 4 Pathways',
      'Kinetic Energy E_k = ½mv², GPE E_p = mgh & Elastic Potential Energy E_e = ½ke²',
      'Specific Heat Capacity ΔE = m c Δθ & Closed-system conservation transfers',
      'Power P = E / t = W / t & Mechanical/Electrical Efficiency',
      'Insulation (thermal conductivity) & Renewable vs Non-Renewable resources'
    ],
    summary:
      'Topic 1 unifies quantitative energy conservation equations (converting falling GPE into kinetic energy or stretched springs) with experimental calorimetry and global power generation trade-offs.',
    keyPoints: [
      'Don’t confuse energy transfer Pathways (Mechanical, Electrical, Heating, Radiation) with Stores (Kinetic, Thermal, etc.).',
      'Falling object conservation: ignoring air resistance, Loss in GPE = Gain in Kinetic Energy → mgh = ½mv² (Notice mass m cancels, so v = √(2gh)!).',
      'Efficiency can be expressed as a decimal (0 to 1) OR percentage (0% to 100%) — NEVER greater than 100%!',
      'Lower wall thermal conductivity and thicker insulation decrease the rate of cooling through a building wall.'
    ],
    formulasOrQuotes: [
      'E_k = ½ m v²  |  E_p = m g h  |  E_e = ½ k e²',
      'ΔE = m c Δθ  |  P = E / t  |  Efficiency = Useful Output ÷ Total Input'
    ],
    workedExample: {
      title: 'Two-Step Conservation Transfer (Higher 4-Mark)',
      question: 'A 2.0 kg ball is dropped from 5.0 m (g = 9.8 N/kg). Ignoring air resistance, calculate its impact speed.',
      solution:
        '1. Initial GPE: E_p = mgh = 2.0 × 9.8 × 5.0 = 98 J.\n2. All GPE transfers to Kinetic Energy: E_k = ½mv² = 98 J.\n3. ½ × 2.0 × v² = 98 → v² = 98 → v = √98 ≈ 9.9 m/s.'
    },
    examinerPitfalls: [
      'Forgetting to SQUARE velocity v in E_k = ½mv² (especially when rearranging: v = √(2E/m)!).',
      'Leaving spring extension e in centimetres instead of converting to METRES!'
    ],
    keywords: ['energy', 'kinetic energy', 'gravitational potential', 'gpe', 'specific heat capacity', 'efficiency', 'power', 'thermal conductivity', 'renewable', 'insulation']
  },
  {
    id: 'phys-2-electricity',
    subjectId: 'science-phys',
    topic: '2. Electricity, Circuits & National Grid (Paper 1)',
    paper: 'Paper 1 (8463/1H)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'Practicals 3–4: Wire Length/Series-Parallel Resistance & I-V Characteristics',
    subtopics: [
      'Charge Q = I t, Potential Difference V = E / Q, Ohm’s Law V = I R',
      'Series Circuits (same I, V splits, R_tot = R₁+R₂) vs Parallel Circuits (I splits, same V across branches, R_tot < smallest R)',
      'I–V Characteristic Graphs: Ohmic Resistor, Filament Lamp (heating ↑ R), Diode (one-way)',
      'Thermistor (Temp ↑ → R ↓) & LDR (Light ↑ → R ↓) sensing circuits',
      'UK Mains AC (230 V, 50 Hz), Live (Brown 230V), Neutral (Blue 0V), Earth (Yellow/Green 0V safety)',
      'Electrical Power P = V I = I² R, E = P t & National Grid Step-up/Step-down Transformers',
      'Triple Only: Static Electricity (electron transfer by friction) & Radial/Parallel Electric Fields'
    ],
    summary:
      'Electricity spans circuit analysis, non-linear component graphs (filament lamps, diodes, thermistors), domestic 3-pin safety, and National Grid transmission power loss physics.',
    keyPoints: [
      'Adding resistors in SERIES increases total resistance; adding resistors in PARALLEL creates an extra current path, REDUCING total resistance below the smallest individual branch resistor!',
      'Filament lamp I–V graph curves flatter at high voltage because higher current heats the filament → metal lattice ions vibrate faster → more frequent collisions with electrons → Resistance INCREASES.',
      'National Grid: Step-up transformers boost PD up to ~400,000 V to drop current I (since P = VI); because cable heating loss P = I²R scales with current SQUARED, thermal waste is slashed!',
      'Static sparks (Triple): only NEGATIVE ELECTRONS ever move during rubbing friction (protons are locked in nuclei!).'
    ],
    formulasOrQuotes: [
      'Q = I t  |  V = I R  |  E = Q V  |  P = V I = I² R  |  E = P t',
      'UK Mains: 230 V, 50 Hz Alternating Current (AC)',
      'Earth wire (0 V) + Fuse melts if live wire touches metal casing'
    ],
    workedExample: {
      title: 'Thermistor Potential Divider Control (Higher 4-Mark)',
      question: 'A thermistor and fixed resistor are connected in series across a 12 V battery. Explain what happens to the PD across the fixed resistor when the room gets hotter.',
      solution:
        '1. As temperature increases, the resistance of the thermistor DECREASES.\n2. Total circuit resistance decreases, so total current I increases (I = V/R).\n3. Therefore potential difference V = I × R across the fixed resistor INCREASES (taking a larger share of the 12 V supply).'
    },
    examinerPitfalls: [
      'Saying "positive charges move onto an acetate rod when rubbed" — ALWAYS say NEGATIVE ELECTRONS transferred FROM the rod!',
      'Stating in mains plugs that the Neutral wire "carries no current" — it carries the SAME alternating current back to the station, just at ~0 V!'
    ],
    keywords: ['electricity', 'current', 'potential difference', 'ohm', 'resistance', 'series', 'parallel', 'iv graph', 'filament', 'diode', 'ldr', 'thermistor', 'national grid', 'transformer', 'mains', 'static', 'electric field']
  },
  {
    id: 'phys-3-particle-model',
    subjectId: 'science-phys',
    topic: '3. Particle Model of Matter & Latent Heat (Paper 1)',
    paper: 'Paper 1 (8463/1H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practical 5: Determining Density of Regular & Irregular Solids + Liquids',
    subtopics: [
      'Density ρ = m / V & displacement Eureka can technique',
      'States of matter, Conservation of mass & Internal Energy (Kinetic + Potential store)',
      'Heating/Cooling Graphs: Specific Heat Capacity (sloping) vs Specific Latent Heat (flat plateaus!)',
      'Specific Latent Heat of Fusion (s↔l) & Vaporisation (l↔g): E = m L',
      'Gas Pressure & Temperature (constant V) + Triple Higher: Boyle’s Law p V = constant & Work done compressing a gas'
    ],
    summary:
      'Topic 3 clarifies the vital energy distinction between temperature rise (average kinetic energy rising) and change of state (potential energy rising at strictly constant temperature), plus Triple gas compression laws.',
    keyPoints: [
      'Internal energy = TOTAL kinetic energy + potential energy of all particles inside a system.',
      'During melting or boiling, thermal energy breaks/weakens intermolecular forces, INCREASING particle POTENTIAL energy while kinetic energy & TEMPERATURE stay strictly constant (flat horizontal line on heating curve!).',
      'Boyle’s Law (Triple Higher): At constant temperature, p × V = constant. Halving volume doubles collision frequency with container walls → doubles pressure!',
      'Compressing gas rapidly with a bicycle pump does mechanical work on the gas → increases internal energy → temperature rises.'
    ],
    formulasOrQuotes: [
      'Density ρ = m / V  (kg/m³ or g/cm³)',
      'Latent Heat: E = m L  (Temperature stays CONSTANT during change of state!)',
      'Boyle’s Law (const T): p₁ V₁ = p₂ V₂'
    ],
    workedExample: {
      title: 'Two-Stage Heating + Vaporisation Calculation (Higher)',
      question: 'Calculate total energy to heat 0.50 kg of water from 20°C to 100°C (c = 4200 J/kg°C) and completely boil it away (L_v = 2,260,000 J/kg).',
      solution:
        '1. Heat water 20°C → 100°C: E₁ = m c Δθ = 0.50 × 4200 × (100 − 20) = 168,000 J.\n2. Boil at constant 100°C: E₂ = m L_v = 0.50 × 2,260,000 = 1,130,000 J.\n3. Total energy = 168,000 + 1,130,000 = 1,298,000 J (1.30 MJ).'
    },
    examinerPitfalls: [
      'Thinking kinetic energy rises during boiling — temperature is constant during a state change, so POTENTIAL energy rises!',
      'Forgetting to read water volume from a measuring cylinder at eye level (bottom of meniscus) in density RP5.'
    ],
    keywords: ['density', 'eureka can', 'internal energy', 'latent heat', 'fusion', 'vaporisation', 'boyle', 'gas pressure', 'piston', 'heating curve']
  },
  {
    id: 'phys-4-atomic-radiation',
    subjectId: 'science-phys',
    topic: '4. Atomic Structure, Radiation & Nuclear Physics (Paper 1)',
    paper: 'Paper 1 (8463/1H)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Atomic radius (~1×10⁻¹⁰ m), Nucleus (~1/10,000th atom), Isotopes & Rutherford/Bohr models',
      'Radioactive Decay: Alpha (⁴₂He, strongly ionising), Beta (⁰₋₁e), Gamma (EM wave), Neutron',
      'Balancing nuclear decay equations (mass number A & atomic number Z conserved)',
      'Half-Life (random nature, graphical & Higher ratio calculations) + Background Radiation',
      'Irradiation vs Contamination (risks, shielding & medical tracers)',
      'Triple Only: Nuclear Fission (U-235 + slow neutron → 2 daughter nuclei + neutrons + energy) & Nuclear Fusion (light nuclei join at high T/P)'
    ],
    summary:
      'Atomic & Nuclear Physics moves from Rutherford’s nuclear discovery to balancing nuclear equations, half-life decay graphs (accounting for background count!), and Triple fission/fusion power.',
    keyPoints: [
      'Alpha emission drops Mass number by 4 and Atomic number by 2; Beta⁻ emission leaves Mass number UNCHANGED and INCREASES Atomic number by +1 (neutron splits into proton + electron!).',
      'Contamination = unwanted radioactive atoms are ON/INSIDE an object and keep emitting radiation until cleaned/decayed. Irradiation = exposure to radiation rays from an external source WITHOUT making the object radioactive!',
      'Medical tracers use short half-life GAMMA (or beta) emitters so radiation escapes the body to a detector without causing heavy local alpha ionisation damage and decays swiftly afterwards.',
      'Fusion (Triple): joining light hydrogen nuclei into helium at extreme temperature & pressure inside stars so positively charged nuclei overcome electrostatic repulsion.'
    ],
    formulasOrQuotes: [
      'Alpha: ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He  |  Beta: ᴬ_Z X → ᴬ_{Z+1} Y + ⁰₋₁e',
      'Always SUBTRACT background count before calculating half-life halving!',
      'After n half-lives: Remaining fraction = (1/2)ⁿ'
    ],
    workedExample: {
      title: 'Half-Life with Background Count Correction (Higher)',
      question: 'A GM tube measures a total count rate of 170 cpm. Background radiation is 10 cpm. If the isotope’s half-life is 4 hours, what will the GM tube read after 12 hours?',
      solution:
        '1. Corrected initial source count = 170 − 10 = 160 cpm.\n2. Half-lives elapsed n = 12 ÷ 4 = 3.\n3. Source count after 3 half-lives = 160 × (1/2)³ = 160 ÷ 8 = 20 cpm.\n4. Add constant background back on for total GM reading: 20 + 10 = 30 cpm!'
    },
    examinerPitfalls: [
      'Halving the background radiation! Background radiation stays constant and must be subtracted first and added back at the end!',
      'Saying "alpha radiation bounces back in contamination" — distinguish clearly between receiving rays (irradiation) vs harbouring radioactive particles (contamination).'
    ],
    keywords: ['atomic structure', 'alpha', 'beta', 'gamma', 'half life', 'background radiation', 'contamination', 'irradiation', 'fission', 'fusion', 'nuclear', 'decay equation']
  },
  {
    id: 'phys-5-forces-motion',
    subjectId: 'science-phys',
    topic: '5. Forces, Motion, Momentum & Pressure (Paper 2)',
    paper: 'Paper 2 (8463/2H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practicals 6–7: Hooke’s Law (Spring Extension) & F = ma Acceleration',
    subtopics: [
      'Scalars vs Vectors, Higher Vector Triangles & Resolving orthogonal forces',
      'Weight W = mg, Work Done W = F s, Hooke’s Law F = k e & Elastic Limit',
      'Triple Only: Moments M = F d (clockwise = anticlockwise), Levers & Gears',
      'Triple & Higher: Pressure in Fluids (p = h ρ g) & Upthrust (Archimedes)',
      'Distance-Time vs Velocity-Time graphs (Gradient = a, Area under v-t = Distance!)',
      'Uniform Acceleration v² − u² = 2 a s, Newton’s 1st/2nd/3rd Laws & Higher Inertia',
      'Stopping Distance (Thinking + Braking), Terminal Velocity & Higher Conservation of Momentum (p = mv, F = Δ(mv)/Δt)'
    ],
    summary:
      'Forces is the biggest chapter in Physics Paper 2 (~50% of Paper 2 marks!). It spans kinematics graphs, vector resolution, Newton’s laws, Triple hydraulics/moments/fluid pressure, and Higher momentum safety.',
    keyPoints: [
      'Terminal Velocity (6-mark classic!): At release, zero speed → zero air resistance → resultant downward weight → max downward acceleration. As speed rises, air resistance grows → resultant force & acceleration decrease. Eventually air resistance = weight → ZERO resultant force → constant TERMINAL VELOCITY.',
      'Momentum (Higher): Total momentum BEFORE an explosion/collision EQUALS total momentum AFTER (in a closed system). Remember velocity direction signs (+ vs −)!',
      'Car safety (airbags, crumple zones, seatbelts): ALL perform the exact same momentum change in a LONGER collision impact time Δt → by F = mΔv / Δt, impact force on passenger drops sharply!',
      'Upthrust (Triple Higher): Fluid pressure p = h ρ g is higher on the BOTTOM surface of a submerged object than the top → net upward force (Upthrust). Object floats if Upthrust = Weight!'
    ],
    formulasOrQuotes: [
      'F = m a  |  v² − u² = 2 a s  |  p = m v  |  F = (mΔv) / Δt',
      'M = F d  |  Fluid Pressure p = h ρ g  |  Hooke’s Law F = k e',
      'Area under Velocity-Time graph = Distance travelled'
    ],
    workedExample: {
      title: 'Recoil Velocity via Conservation of Momentum (Higher)',
      question: 'A 4.0 kg rifle fires a 0.010 kg bullet forward at 400 m/s. Calculate the recoil velocity of the rifle.',
      solution:
        '1. Initial total momentum = 0 kg m/s (both stationary).\n2. Final momentum = (4.0 × v_rifle) + (0.010 × 400) = 4v + 4.0.\n3. Set total after = total before: 4v + 4.0 = 0 → v = −1.0 m/s (1.0 m/s backwards!).'
    },
    examinerPitfalls: [
      'Forgetting direction signs in momentum collisions (e.g. two trolleys moving toward each other!).',
      'Saying "air resistance becomes bigger than weight when parachute opens so the skydiver goes UP" — NO! Resultant force points UP so the skydiver DECELERATES while still falling DOWNWARD until forces rebalance!',
      'Multiplying distance by slanted beam length instead of PERPENDICULAR distance to pivot in Moments.'
    ],
    keywords: ['force', 'scalar', 'vector', 'hooke', 'moment', 'gear', 'lever', 'fluid pressure', 'upthrust', 'terminal velocity', 'acceleration', 'momentum', 'impulse', 'stopping distance', 'newton']
  },
  {
    id: 'phys-6-waves-em-lenses',
    subjectId: 'science-phys',
    topic: '6. Waves, EM Spectrum, Sound & Lenses (Paper 2)',
    paper: 'Paper 2 (8463/2H)',
    tierFocus: 'Higher Only',
    requiredPracticalOrText: 'Practicals 8–10: Ripple Tank/String Waves, Reflection/Refraction & Infrared Emission',
    subtopics: [
      'Transverse vs Longitudinal waves, Wave equation v = f λ & Period T = 1 / f',
      'Triple & Higher: Sound waves, Human hearing (20 Hz–20 kHz), Ultrasound imaging & Seismic P/S waves (Earth’s liquid outer core!)',
      'Higher Refraction: Wavefronts entering denser medium slow down & bend TOWARD normal',
      'Electromagnetic Spectrum (Radio→Micro→IR→Visible→UV→X-ray→Gamma) & Higher radio-wave oscillation',
      'Triple Only: Reflection (specular vs diffuse), Colour filters, Convex vs Concave Lenses (Ray Diagrams & Magnification)',
      'Triple & Higher: Black Body Radiation & Global Temperature balance'
    ],
    summary:
      'Topic 6 covers mechanical wave kinematics, Triple ultrasound & seismic Earth imaging, Higher wavefront refraction + radio-wave EM theory, ray-tracing lenses, and black body thermal equilibrium.',
    keyPoints: [
      'Wavefront Refraction (Higher): When light enters glass at an angle, the first side of the wavefront enters first and SLOWS DOWN while the other side stays fast in air, pivoting the ray TOWARD the normal (wavelength decreases, frequency stays strictly CONSTANT!).',
      'Seismic Proof of Earth’s Core (Triple Higher): Longitudinal P-waves travel through solids AND liquids (refracting smoothly); Transverse S-waves CANNOT travel through liquids → S-wave shadow zone proves Earth has a liquid outer core!',
      'Lenses (Triple): Convex (converging) lens forms REAL inverted diminished/magnified images if object is beyond F, or VIRTUAL upright magnified image if object is closer than F. Concave (diverging) ALWAYS forms a diminished upright VIRTUAL image.',
      'Black Body Radiation: Matt black surfaces are BOTH the best absorbers AND best emitters of IR radiation.'
    ],
    formulasOrQuotes: [
      'v = f λ  |  T = 1 / f  (Wave speed = frequency × wavelength)',
      'Lens Magnification = Image Height ÷ Object Height  (dimensionless ratio)',
      'EM Order (Low f / Long λ → High f / Short λ): R M I V U X G'
    ],
    workedExample: {
      title: 'How Radio Waves Are Produced & Received (Higher 3-Mark)',
      question: 'Explain how radio waves are generated by a transmitter and create an alternating current in a receiving aerial.',
      solution:
        '1. An alternating current in the transmitter circuit causes electrons in the transmitting aerial to oscillate.\n2. This produces oscillating electromagnetic radio waves of the same frequency.\n3. When absorbed by a receiving aerial, the radio wave’s oscillating electric/magnetic fields induce electrons to oscillate at the identical frequency, producing a matching AC signal.'
    },
    examinerPitfalls: [
      'Claiming frequency changes during refraction — speed AND wavelength decrease together; FREQUENCY NEVER CHANGES!',
      'Drawing light rays WITHOUT arrowheads or failing to dash virtual rays behind a lens/mirror.'
    ],
    keywords: ['wave', 'transverse', 'longitudinal', 'frequency', 'wavelength', 'refraction', 'wavefront', 'em spectrum', 'ultrasound', 'seismic', 'lens', 'convex', 'concave', 'magnification', 'black body', 'infrared']
  },
  {
    id: 'phys-7-magnetism-transformers',
    subjectId: 'science-phys',
    topic: '7. Magnetism, Motor Effect & Transformers (Paper 2)',
    paper: 'Paper 2 (8463/2H)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Permanent vs Induced magnets & Magnetic field patterns (wire, solenoid, electromagnet)',
      'Higher Only: The Motor Effect (F = B I l), Magnetic Flux Density (Tesla) & Fleming’s Left-Hand Rule',
      'DC Electric Motor (Split-Ring Commutator) & Triple Loudspeaker cone oscillation',
      'Triple & Higher: The Generator Effect (Electromagnetic Induction), Alternators (AC slip rings) vs Dynamos (DC split-ring) & Microphones',
      'Triple & Higher: Transformer equation (V_p / V_s = n_p / n_s) & 100% power conservation (V_p I_p = V_s I_s)'
    ],
    summary:
      'Topic 7 is almost entirely Higher / Triple Science! Master Fleming’s Left-Hand Rule for the Motor Effect, split-ring vs slip-ring commutators, and electromagnetic induction in generators & transformers.',
    keyPoints: [
      'Fleming’s Left-Hand Rule (Motors - forces created by current): ThuMb = Motion/Force, First finger = Field (North→South), seCond finger = Conventional Current (+→−).',
      'DC Split-Ring Commutator reverses current direction in the coil every HALF turn so force keeps turning the coil in ONE continuous direction!',
      'Generator Effect (Triple Higher): Moving a conductor across magnetic field lines (cutting flux) INDUCES a potential difference; its induced magnetic field always OPPOSES the original change (Lenz’s Law spirit).',
      'Transformers REQUIRE Alternating Current (AC) because AC creates a continuously changing magnetic field in the soft iron core to induce PD in the secondary coil (DC gives zero steady secondary output!).'
    ],
    formulasOrQuotes: [
      'Motor Force: F = B × I × l   (B in Tesla T, I in A, l in m)',
      'Transformer Ratio: V_p / V_s = n_p / n_s  |  100% Efficiency: V_p I_p = V_s I_s'
    ],
    workedExample: {
      title: 'Step-Down Transformer Current & Turns Calculation (Triple Higher)',
      question: 'An ideal transformer steps 230 V mains down to 11.5 V. The primary coil has 1,000 turns and draws 0.25 A. Find secondary turns and secondary current.',
      solution:
        '1. Turns ratio: 230 / 11.5 = 1000 / n_s → 20 = 1000 / n_s → n_s = 50 turns.\n2. Power balance (V_p I_p = V_s I_s): 230 × 0.25 = 11.5 × I_s → 57.5 = 11.5 I_s → I_s = 5.0 A.'
    },
    examinerPitfalls: [
      'Using Fleming’s Right hand instead of LEFT hand for the Motor Effect!',
      'Saying current flows THROUGH the laminated iron core of a transformer — the iron core only channels MAGNETIC FIELD; coils are insulated!',
      'Confusing slip rings (AC alternator output) with split-ring commutator (DC dynamo/motor).'
    ],
    keywords: ['magnetism', 'electromagnet', 'solenoid', 'motor effect', 'fleming', 'flux density', 'commutator', 'loudspeaker', 'generator', 'alternator', 'dynamo', 'microphone', 'transformer']
  },
  {
    id: 'phys-8-space',
    subjectId: 'science-phys',
    topic: '8. Space Physics: Stars, Orbits & Red-Shift (Paper 2)',
    paper: 'Paper 2 (8463/2H)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Solar System (Sun, 4 rocky, 4 gas giants, moons, dwarf planets)',
      'Life Cycle of Stars: Nebula → Protostar → Main Sequence (equilibrium) → Red Giant → White/Black Dwarf vs Red Supergiant → Supernova → Neutron Star / Black Hole',
      'Circular Orbits (Higher): Gravity provides centripetal force; constant speed, changing velocity (direction changes → accelerating!)',
      'Red-Shift: Light wavelengths stretched as galaxies recede faster further away',
      'Big Bang Theory, CMBR (Cosmic Microwave Background), Dark Matter & Dark Energy'
    ],
    summary:
      'Exclusive to Triple Physics Paper 2, Space Physics synthesises nuclear fusion nucleosynthesis inside stars, circular orbital mechanics, and cosmological evidence for an expanding universe.',
    keyPoints: [
      'Main sequence equilibrium: outward thermal radiation pressure from nuclear fusion BALANCES inward gravitational attraction.',
      'Supernova explosions are hot enough to fuse elements HEAVIER than iron (e.g. gold, uranium) and scatter them across space to form future planets.',
      'Higher Orbital Mechanics: A satellite in a stable circular orbit moves at constant SPEED, yet its VELOCITY continuously changes because direction changes — meaning it is constantly ACCELERATING toward the centre! Closer orbit requires FASTER orbital speed.',
      'Red-shift: absorption lines in galaxy spectra shift toward longer RED wavelengths; galaxies further away exhibit GREATER red-shift (receding faster), proving space itself is expanding from a Big Bang.'
    ],
    formulasOrQuotes: [
      'Main Sequence: Fusion outward pressure = Gravity inward pull',
      'Red-shift: Observed wavelength > Expected wavelength → Galaxy moving AWAY'
    ],
    workedExample: {
      title: 'Why Stable Circular Orbits Accelerate (Higher 3-Mark)',
      question: 'Explain why a geostationary satellite orbiting Earth at constant speed is accelerating, and what happens if its speed decreases.',
      solution:
        '1. Velocity is a vector (speed + direction). Because the satellite continuously changes direction along a circle, its velocity changes, so gravity provides centripetal acceleration.\n2. To stay in stable orbit at a given radius requires a specific speed; if it slows down, gravity pulls it inward into a lower-radius orbit (or spiral crash if slowed excessively).'
    },
    examinerPitfalls: [
      'Saying stars burn fuel "with oxygen" — stars release energy via NUCLEAR FUSION of hydrogen nuclei into helium, NOT chemical combustion!',
      'Confusing Red-shift with objects literally turning red in colour — it means spectral dark absorption lines shift slightly toward the red end (longer wavelength).'
    ],
    keywords: ['space', 'nebula', 'protostar', 'main sequence', 'supernova', 'neutron star', 'black hole', 'orbit', 'centripetal', 'red shift', 'big bang', 'dark matter', 'dark energy']
  },
  {
    id: 'phys-practicals',
    subjectId: 'science-phys',
    topic: 'Physics Required Practicals (1–10)',
    paper: 'Paper 1 (1–5) & Paper 2 (6–10)',
    tierFocus: 'Core + Higher',
    requiredPracticalOrText: 'All 10 AQA 8463 Physics Required Practicals',
    subtopics: [
      'RP1 Specific Heat Capacity: immersion heater, joulemeter/VIt, insulated metal block, c = ΔE / (m Δθ)',
      'RP2 Thermal Insulation (Triple): beaker wraps / thickness vs cooling curve gradient',
      'RP3 Resistance: constantan wire length (heating risk → low current/switch off between readings) & series/parallel combinations',
      'RP4 I–V Characteristics: variable resistor/potentiometer + ammeter (series) + voltmeter (parallel) for resistor, bulb, diode',
      'RP5 Density: Vernier calipers/micrometer + balance + Eureka displacement can',
      'RP6 Hooke’s Law: clamp stand + metre ruler with pointer + slotted masses; linear limit of proportionality',
      'RP7 F = ma Acceleration: air track/trolley + light gates (varying mass keeps F constant; transfer masses between hanger & trolley so total system mass stays constant!)',
      'RP8 Ripple Tank & Standing String Waves: measure length of 10 waves ÷ 10; v = f λ',
      'RP9 Light Reflection & Refraction (Triple): ray box glass/perspex block, measure angles to NORMAL',
      'RP10 Leslie Cube Infrared Radiation: shiny silver vs matt black faces, IR detector at equal distance!'
    ],
    summary:
      'Physics practical questions test precision error reduction (zero errors, parallax errors via eye-level pointers, thermal equilibration, and switching circuits off between readings to prevent wire heating).',
    keyPoints: [
      'RP3 Resistance: Keep current low and turn power off between readings so wire does NOT heat up (temperature changes would increase resistance and ruin linearity!). Check zero error on ruler/ammeter.',
      'RP7 Acceleration (F = ma) CLASSIC TRAP: When varying accelerating force using hanging masses, move weights FROM the trolley ONTO the weight hanger (and vice versa) so TOTAL accelerating mass (m_trolley + m_hanger) stays STRICTLY CONSTANT!',
      'RP8 Waves: measure across 5 or 10 wavelengths and divide by 5 or 10 to minimise percentage measurement error.',
      'RP9 Light: ALL angles of incidence, reflection, and refraction are measured to the NORMAL (perpendicular 90° line), NEVER to the block face!'
    ],
    formulasOrQuotes: [
      'RP1: c = (V × I × t) ÷ (m × Δθ)  [Watch for heat loss making measured c too HIGH!]',
      'RP7: Keep total mass M_system = m_trolley + m_hanger CONSTANT when testing a ∝ F!'
    ],
    workedExample: {
      title: 'Why Measured Specific Heat Capacity Exceeds Textbook Value (RP1)',
      question: 'In RP1 with an aluminium block, a student measures c = 1,040 J/kg°C instead of 900 J/kg°C. Explain why.',
      solution:
        'Not all electrical energy supplied by the heater is transferred to the aluminium block — some thermal energy dissipates to the surrounding air/bench. Because ΔE_supplied used in c = ΔE/(mΔθ) is larger than actual thermal gain of the block, the calculated c is overestimated.'
    },
    examinerPitfalls: [
      'Measuring angle of incidence relative to the glass mirror/block surface instead of the NORMAL.',
      'Adding extra masses onto the hanger in RP7 without removing equal mass from the trolley!'
    ],
    keywords: ['physics practical', 'leslie cube', 'ripple tank', 'air track', 'light gate', 'hooke practical', 'shc practical', 'iv practical', 'normal line']
  }
];
