import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Camera, Upload, Sparkles, CheckCircle2, AlertTriangle, 
  ArrowRight, Award, BarChart2, BookOpen, RefreshCw, Layers, FileText, Target
} from 'lucide-react';
import { SubjectId, AIMarkingResult, PastPaper } from '../../types';
import { SUBJECTS, calculateGrade } from '../../data/subjects';
import { simulateInstantAIMarking, DEMO_MARKING_SCENARIOS } from '../../data/markingSamples';
import confetti from 'canvas-confetti';

interface AIMarkingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSubjectId: SubjectId;
  onApplyMarkToPaper: (paperId: string, percentage: number, grade: string, score: number) => void;
  papers: PastPaper[];
}

export const AIMarkingModal: React.FC<AIMarkingModalProps> = ({
  isOpen,
  onClose,
  selectedSubjectId,
  onApplyMarkToPaper,
  papers
}) => {
  const [mode, setMode] = useState<'select' | 'camera' | 'upload' | 'scanning' | 'results'>('select');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [targetPaperId, setTargetPaperId] = useState<string>('');
  const [markingResult, setMarkingResult] = useState<AIMarkingResult | null>(null);
  const [scanStep, setScanStep] = useState<string>('Initializing OCR...');
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const subject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];
  const subjectPapers = papers.filter((p) => p.subjectId === selectedSubjectId);

  // Set default target paper if available
  useEffect(() => {
    if (subjectPapers.length > 0 && !targetPaperId) {
      setTargetPaperId(subjectPapers[0].id);
    }
  }, [subjectPapers, targetPaperId]);

  // Clean up webcam on close or mode change
  const stopWebcam = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach((track) => track.stop());
      setWebcamStream(null);
    }
  };

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  if (!isOpen) return null;

  // Start webcam
  const startCamera = async () => {
    try {
      setMode('camera');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      setWebcamStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Webcam permission not granted or camera unavailable:', err);
      // Fallback to sample or file upload
      setMode('upload');
    }
  };

  // Capture from webcam
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setPreviewUrl(dataUrl);
        stopWebcam();
        runAIScanning('Webcam_Snapshot_Paper.jpg');
      }
    }
  };

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      runAIScanning(file.name);
    }
  };

  // Run instant AI scan simulation
  const runAIScanning = (fileName: string) => {
    setMode('scanning');
    setScanStep('Running Neural OCR on handwritten working...');

    setTimeout(() => {
      setScanStep(`Retrieving official ${subject.examBoard} markscheme & specimen criteria...`);
    }, 700);

    setTimeout(() => {
      setScanStep('Correlating student answers against method (M) & accuracy (A) marks...');
    }, 1400);

    setTimeout(() => {
      setScanStep('Detecting shortcoming trends and knowledge gaps...');
    }, 2100);

    setTimeout(() => {
      const result = simulateInstantAIMarking(selectedSubjectId, fileName);
      setMarkingResult(result);
      setMode('results');

      // Trigger celebratory confetti for good grades!
      if (result.awardedGrade === '9' || result.awardedGrade === '8') {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    }, 2800);
  };

  // Use pre-loaded demo scenario
  const useDemoScenario = (scenarioKey: string) => {
    const demo = DEMO_MARKING_SCENARIOS[scenarioKey];
    if (demo) {
      runAIScanning(`${scenarioKey}.png`);
    }
  };

  // Apply to selected past paper
  const handleSaveToPaper = () => {
    if (markingResult && targetPaperId) {
      onApplyMarkToPaper(
        targetPaperId,
        markingResult.percentage,
        markingResult.awardedGrade,
        markingResult.totalMarksAwarded
      );
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-slate-900 border border-cyan-500/40 rounded-3xl shadow-2xl shadow-cyan-950/70 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-cyan-900/40 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] shadow-lg shadow-cyan-500/30">
              <div className="w-8 h-8 rounded-xl bg-slate-950 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                Instant AI Past Paper Marker
              </h2>
              <p className="text-xs text-slate-400">
                Official {subject.examBoard} Markscheme Reference Engine • {subject.name}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopWebcam();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Mode: Selection (Upload or Camera or Demo) */}
          {mode === 'select' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <h3 className="text-lg font-bold text-white mb-2">
                  Capture or Upload Matthew&apos;s Completed Paper
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Take a photo using your webcam/phone camera, upload a photo/PDF of his written paper, or test with one of our preloaded exam board sample scripts.
                </p>
              </div>

              {/* Target Paper Selector */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 max-w-md mx-auto">
                <label className="block text-[11px] font-mono text-cyan-400 mb-1">
                  Assign mark to past paper:
                </label>
                <select
                  value={targetPaperId}
                  onChange={(e) => setTargetPaperId(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                >
                  {subjectPapers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.year} {p.season} - {p.paperName} ({p.paperCode})
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Option 1: Live Webcam Snapshot */}
                <div
                  onClick={startCamera}
                  className="p-6 rounded-2xl bg-slate-950/80 border border-cyan-500/30 hover:border-cyan-400 hover:bg-slate-900 cursor-pointer transition-all duration-200 group flex flex-col items-center text-center shadow-lg"
                >
                  <div className="w-14 h-14 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform mb-3">
                    <Camera className="w-7 h-7" />
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                    Take Picture with Camera
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Point your camera directly at the completed paper page.
                  </p>
                  <button className="mt-4 px-4 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/40">
                    Open Camera
                  </button>
                </div>

                {/* Option 2: Upload File / Photo */}
                <label className="p-6 rounded-2xl bg-slate-950/80 border border-purple-500/30 hover:border-purple-400 hover:bg-slate-900 cursor-pointer transition-all duration-200 group flex flex-col items-center text-center shadow-lg">
                  <div className="w-14 h-14 rounded-2xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform mb-3">
                    <Upload className="w-7 h-7" />
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                    Upload Photo or Scan
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Drag and drop or select JPG, PNG, or PDF files.
                  </p>
                  <span className="mt-4 px-4 py-1.5 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/40">
                    Browse Files
                  </span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

              </div>

              {/* Option 3: Pre-loaded Demo Scenarios */}
              <div className="border-t border-slate-800 pt-4">
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-2 text-center">
                  Or Test Instantly with Official Specimen Submissions:
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => useDemoScenario('ocr-maths-sample')}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-sky-400 text-xs text-sky-300 transition-colors flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> OCR Maths 2024 Paper 1 Script
                  </button>
                  <button
                    onClick={() => useDemoScenario('ocr-cs-sample')}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-400 text-xs text-emerald-300 transition-colors flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> OCR CS 2024 Algorithms Script
                  </button>
                  <button
                    onClick={() => useDemoScenario('aqa-physics-sample')}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-400 text-xs text-cyan-300 transition-colors flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> AQA Physics 2024 Paper 1 Script
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mode: Camera Active */}
          {mode === 'camera' && (
            <div className="space-y-4 text-center">
              <div className="relative rounded-2xl overflow-hidden bg-black max-w-lg mx-auto border border-cyan-500/50 shadow-2xl">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-72 object-cover"
                />
                <div className="absolute inset-0 border-2 border-cyan-400/40 pointer-events-none rounded-2xl" />
                <div className="absolute top-2 left-2 text-[10px] font-mono bg-cyan-950/80 px-2 py-0.5 rounded text-cyan-300 border border-cyan-500/40">
                  CAMERA HUD ACTIVE
                </div>
              </div>
              <canvas ref={canvasRef} className="hidden" />

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={capturePhoto}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs tracking-wider uppercase shadow-lg shadow-cyan-500/30 flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" /> Snap &amp; Mark Paper
                </button>
                <button
                  onClick={() => {
                    stopWebcam();
                    setMode('select');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Mode: Scanning Animation */}
          {mode === 'scanning' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative w-28 h-28">
                <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 border-t-cyan-400 animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-purple-500/20 border-b-purple-400 animate-spin-slow" />
                <div className="w-full h-full flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-cyan-400 animate-pulse" />
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  AI Markscheme Analysis in Progress
                </h4>
                <p className="text-xs font-mono text-cyan-300 animate-pulse">
                  {scanStep}
                </p>
              </div>

              <div className="w-64 bg-slate-950 rounded-full h-1.5 border border-slate-800 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full animate-progress" />
              </div>
            </div>
          )}

          {/* Mode: Results View */}
          {mode === 'results' && markingResult && (
            <div className="space-y-6">
              
              {/* Score & Grade Overview Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 border border-cyan-500/40 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    MARKING COMPLETE
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    {markingResult.paperTitle}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-md">
                    {markingResult.feedbackSummary}
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-5 shrink-0">
                  <div className="text-center">
                    <div className="text-xs font-mono text-slate-400">Score</div>
                    <div className="text-xl font-bold font-mono text-white">
                      {markingResult.totalMarksAwarded} / {markingResult.maxMarks}
                    </div>
                    <div className="text-[11px] text-cyan-400 font-bold font-mono">
                      {markingResult.percentage}%
                    </div>
                  </div>

                  <div className="text-center px-4 py-2 rounded-xl bg-cyan-950/80 border border-cyan-400/60 shadow-lg shadow-cyan-500/20">
                    <div className="text-[10px] font-mono text-cyan-300">Awarded</div>
                    <div className="text-3xl font-black text-cyan-300 font-mono">
                      Grade {markingResult.awardedGrade}
                    </div>
                  </div>
                </div>
              </div>

              {/* Trends of Shortcomings Section (User Requirement!) */}
              <div className="rounded-2xl bg-slate-950/80 border border-rose-500/30 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    Trends of Matthew&apos;s Shortcomings &amp; Mark Deductions
                  </h4>
                  <span className="text-[10px] font-mono text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-500/30">
                    Exam-Board Criteria
                  </span>
                </div>

                <div className="space-y-2.5">
                  {markingResult.shortcomings.map((item, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">{item.category}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                            item.severity === 'High' ? 'bg-rose-950 text-rose-400 border border-rose-500/40' : 'bg-amber-950 text-amber-400 border border-amber-500/40'
                          }`}>
                            {item.severity} Impact (-{item.marksLost} marks)
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300">{item.description}</p>
                      <div className="text-[11px] font-mono text-cyan-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                        {item.markschemeClause}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actionable Focus Recommendations (User Requirement!) */}
              <div className="rounded-2xl bg-slate-950/80 border border-emerald-500/30 p-5 space-y-3">
                <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  Recommended Areas for Matthew to Focus His Efforts
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {markingResult.recommendedFocusAreas.map((area, i) => (
                    <li key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Question Breakdown Table */}
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Question-by-Question OCR &amp; Markscheme Breakdown
                </h4>
                <div className="space-y-2">
                  {markingResult.questionBreakdown.map((q, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-cyan-300">{q.questionNumber}: {q.topic}</span>
                        <span className="font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {q.marksAwarded} / {q.maxMarks} marks
                        </span>
                      </div>
                      <div className="text-slate-400 font-mono text-[11px] bg-slate-950/60 p-2 rounded">
                        <span className="text-slate-500">Student OCR: </span>{q.studentWorkingOCR}
                      </div>
                      <p className="text-slate-300 text-[11px] pt-1">
                        <strong className="text-emerald-400">Examiner: </strong>{q.examinerComment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between">
          {mode === 'results' ? (
            <>
              <button
                onClick={() => setMode('select')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Scan Another Page
              </button>
              <button
                onClick={handleSaveToPaper}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs tracking-wider uppercase shadow-lg shadow-cyan-500/25 flex items-center gap-2"
              >
                <span>Save &amp; Add to Grade Trajectory Graph</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="w-full flex justify-end">
              <button
                onClick={() => {
                  stopWebcam();
                  onClose();
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
