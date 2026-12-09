# Sydney Poster Session 3 — 양자·PDE 포스터 검토

- 검토일: 2026-12-09 (Sydney / AEDT)
- [세션 공식 링크](https://neurips.cc/virtual/2026/loc/sydney/session/137647)
- 세션: 2026-12-09 10:00–13:00 · Hall 1–4 (공개 프로그램 색인 기준)
- 개인 방문: **10:15–12:15 유지**
- 기존 9편 → **41편**, 32편 추가. 방문 우선순위가 아니라 후보 풀입니다.

## 확인 범위와 한계

[공개 프로그램 사본](https://github.com/ark1st/neurips2026-schedule/blob/main/data/papers/s137647.js)의 **1051개 레코드**에 대해 제목·초록 키워드를 검색하고, 관련 후보의 영어 초록을 읽어 포함 여부를 판단했습니다. 논문 전문 1051편을 읽은 전수 문헌 검토가 아닙니다. 수집 파일 Git blob: `75488c9fb2a871abb62e923c9330d855a409c6c7`.

NeurIPS 공식 페이지와 OpenReview는 이번 접속에서 접근 차단·브라우저 검증을 반환했습니다. 따라서 원문 웹페이지 직접 검증이나 공식 최신 전체 목록의 완전성을 주장하지 않습니다. [QRS 일정](https://qrsntu.org/service/neurips26/schedule/?city=sydney)에는 1,051편, [Lacuna 색인](https://lacuna.tiptreesystems.com/venue/neurips/2026/event/137647/sydney-poster-session-3)에는 915편으로 집계 차이가 있어, 더 큰 공개 사본을 사용하되 현장 변경 가능성을 남깁니다. 개별 링크는 사본의 poster ID로 구성하고 제목·보드 번호와 대조했습니다.

검색 범위: quantum/qubit, quantum chemistry, Hamiltonian, Schrödinger, PDE/PIDE/PINN, neural operator, operator learning, fluid/turbulence, Navier–Stokes, Helmholtz, Darcy, Galerkin, finite element/volume, conservation law, reaction–diffusion 및 관련 물리·solver 제목. 단어 일치 자체가 포함 기준은 아닙니다.

## 분류 기준

- **양자**: QML·양자 통계물리·quantum-inspired 방법·양자화학·양자재료. 관련 데이터나 평가만 포함하는 경우에는 **양자 인접**으로 표시.
- **PDE**: 직접 수치 풀이, neural operator, PDE surrogate, 역문제, 데이터 동화, closure, PDE solver 코드 생성.
- **PDE 인접**: operator 설명, 물리 역설계·시뮬레이션, 유체 예측, PDE를 내부 계층으로 쓰는 모델. 직접 PDE 솔버로 오인하지 않도록 구분.
- 기존 단백질·로봇·기후 후보도 유지. 새로운 Oral/Spotlight 등급은 추측해서 추가하지 않음.
- 모든 목록은 **#S 숫자순**. 예: #S211 → #S1001 → #S1209.

## 포스터 목록

| 보드 | 제목 | 구분 | 초록 기반 확인 사항 | 논문 자료 |
|---|---|---|---|
| #S200 | [Efficient Evaluation of LLM Performance with Statistical Guarantees](https://neurips.cc/virtual/2026/loc/sydney/poster/150090) | 사용자 추가 · UQ / LLM 평가 | FAQ: Bayesian factor model과 적응적 질문 선택으로 평가 비용을 줄이면서 정확도 신뢰구간의 점근적 coverage를 유지합니다. 저자: Skyler Wu, Yash Nair, Emmanuel Candes. | [OpenReview](https://openreview.net/forum?id=kmsvWSZXrM) |
| #S211 | [Quantum-Inspired Score-Based Variational Inference](https://neurips.cc/virtual/2026/loc/sydney/poster/152799) | 양자 · Quantum-inspired | 밀도 연산자와 MPO 표현으로 score-based variational inference의 고유공간을 근사합니다. 양자 하드웨어 알고리즘과 구분합니다. | [OpenReview](https://openreview.net/forum?id=QHQvB8TJSh) |
| #S1001 | [Characterizing the Trainability of Instantaneous Quantum Polynomial Circuit Born Machines](https://neurips.cc/virtual/2026/loc/sydney/poster/154648) | 양자 · QML | IQP Born machine의 MMD gradient 분산과 회로·커널 구조를 분석해 학습 가능성을 다룹니다. | [OpenReview](https://openreview.net/forum?id=C2rWYFc9J6) |
| #S1209 | [Training-Free Entangler Selection for Quantum Neural Networks via Hilbert–Schmidt Geometry](https://neurips.cc/virtual/2026/loc/sydney/poster/149136) | 양자 · QML | Hilbert–Schmidt 거리와 classical shadows로 학습 전에 entangler를 선택합니다. | [OpenReview](https://openreview.net/forum?id=saIG4QRgnj) |
| #S1509 | [Functional Gradient Descent with Adaptive Representations](https://neurips.cc/virtual/2026/loc/sydney/poster/148533) | PDE · 최적화 | 함수 gradient의 표현을 적응적으로 바꾸는 FGD 방법이며 수렴 분석과 수치 PDE 풀이 실험을 포함합니다. | [OpenReview](https://openreview.net/forum?id=xCAaTAUix7) |
| #S1605 | [Modeling Quantum Neural Network Gradient With Reinforcement Learning](https://neurips.cc/virtual/2026/loc/sydney/poster/149990) | 양자 · QML | PPO 정책으로 QNN 파라미터 업데이트를 학습하는 최적화 접근입니다. | [OpenReview](https://openreview.net/forum?id=lfrvu8xfsh) |
| #S1705 | [Monroe: A Molecular Foundation Model for In-context Probabilistic Inference](https://neurips.cc/virtual/2026/loc/sydney/poster/154556) | 양자 인접 · 사전학습 데이터 | PM6 양자화학 데이터로 사전학습한 분자 foundation model입니다. 주된 과제는 bioassay 예측이며 QNN 연구는 아닙니다. | [OpenReview](https://openreview.net/forum?id=ChiaszwjMu) |
| #S1710 | [Efficient and Accurate Zero Shot Generation of Symmetric Protein Complexes](https://neurips.cc/virtual/2026/loc/sydney/poster/153113) | 기존 관심 후보 | 사전학습된 SE(3)-equivariant 생성모델을 재학습 없이 대칭 단백질 복합체 생성에 활용합니다. 몫공간·대칭 보존·계산 비용의 연결이 연구실 수학적 관심사와 잘 맞습니다. | [OpenReview](https://openreview.net/forum?id=No1xT9B5Qs) |
| #S1720 | [QT-Net: Rethinking Evaluation of AI Models in Atomic Chemical Space](https://neurips.cc/virtual/2026/loc/sydney/poster/148714) | 양자 · 양자화학 | 원자의 전자 population·multipole 예측과 원자 환경 OOD 평가를 다룹니다. 고전적 ML을 양자화학에 적용합니다. | [OpenReview](https://openreview.net/forum?id=valKr48pWt) |
| #S1816 | [Beyond Drug Discovery: The Nanotechnology Molecular Optimization (NMO) Benchmark](https://neurips.cc/virtual/2026/loc/sydney/poster/139426) | 양자 · 양자재료 | 양자 시뮬레이션을 평가 oracle로 쓰는 나노기술 분자 최적화 benchmark입니다. | [OpenReview](https://openreview.net/forum?id=RSzcctnFXO) |
| #S1818 | [Variable-Length Generative Protein Design via Generalized Poisson Flow](https://neurips.cc/virtual/2026/loc/sydney/poster/148169) | 기존 관심 후보 | 단백질 길이를 미리 고정하지 않는 Generalized Poisson Flow입니다. 연속·이산·기하학적 공간을 함께 다루는 생성 과정과 이론 보장을 살펴볼 bio 분야 추천입니다. | [OpenReview](https://openreview.net/forum?id=znfwhqtvhg) |
| #S2304 | [Mollifier Layers: Enabling Efficient High-Order Derivatives in Inverse PDE Learning](https://neurips.cc/virtual/2026/loc/sydney/poster/156782) | PDE · 역문제 | Mollifier convolution으로 고차 미분을 계산해 PDE 역문제의 메모리 비용과 잡음 민감도를 줄입니다. | [공식 포스터](https://neurips.cc/virtual/2026/loc/sydney/poster/156782) |
| #S2306 | [PhysiFormer: Learning to Simulate Mechanics in World Space](https://neurips.cc/virtual/2026/loc/sydney/poster/155354) | PDE 인접 · 역학 시뮬레이션 | 월드 좌표의 mesh 정점 궤적을 diffusion으로 생성하는 강체·탄성체 모델입니다. 초록상 PDE 직접 솔버로 분류하지 않습니다. | [OpenReview](https://openreview.net/forum?id=6G9JMnjcL7) |
| #S2307 | [Sparsely-Supervised Data Assimilation via Physics-Informed Schrödinger Bridge](https://neurips.cc/virtual/2026/loc/sydney/poster/155316) | PDE · 데이터 동화 | 희소 고충실도 관측과 저충실도 시뮬레이션을 PDE 잔차·hard conditioning으로 결합합니다. Schrödinger bridge는 여기서 양자 계산을 의미하지 않습니다. | [OpenReview](https://openreview.net/forum?id=6WETopIg2t) |
| #S2308 | [INEUS: Iterative Neural Solver for High-Dimensional PIDEs](https://neurips.cc/virtual/2026/loc/sydney/poster/154584) | PDE · 직접 솔버 | 비국소 jump 적분을 single-jump sampling으로 대체하고 고차원 PIDE를 재귀 회귀로 풉니다. | [OpenReview](https://openreview.net/forum?id=CUrpPtcWL3) |
| #S2309 | [OperatorSHAP: Fast and Accurate Shapley Value Estimation for Neural Operators](https://neurips.cc/virtual/2026/loc/sydney/poster/154322) | PDE 인접 · 해석 가능성 | 격자·해상도를 넘나드는 neural operator의 Shapley attribution입니다. 해를 구하는 솔버 자체는 아닙니다. | [OpenReview](https://openreview.net/forum?id=EXq2TaPGfM) |
| #S2310 | [Born-Preconditioned Learning for Iterative Neural PDE Solvers](https://neurips.cc/virtual/2026/loc/sydney/poster/154120) | PDE · 전처리·반복 솔버 | Born preconditioner로 residual 입력과 학습 loss를 맞추고 Helmholtz 등 PDE의 반복 풀이를 가속합니다. | [OpenReview](https://openreview.net/forum?id=G7pWWaC6g5) |
| #S2311 | [Energy-Based Operator Learning in Function Space](https://neurips.cc/virtual/2026/loc/sydney/poster/153867) | PDE · Operator learning | 함수 공간의 조건부 에너지를 학습하며 Navier–Stokes·Darcy·Burgers에서 생성·예측을 평가합니다. | [OpenReview](https://openreview.net/forum?id=I9qAqBoxNx) |
| #S2318 | [Deep Learning-based Algebraic Reynolds Stress Closures for RANS Simulations of Turbulent Flows](https://neurips.cc/virtual/2026/loc/sydney/poster/151498) | PDE · 난류 closure | RANS와 결합한 Reynolds stress closure를 adjoint로 학습해 난류 유동과 형상 간 일반화를 다룹니다. | [OpenReview](https://openreview.net/forum?id=aDNQ6nqqKm) |
| #S2319 | [Co-PiLOT: Constrained Physics-Informed Latent Optimization for Target-Driven Inverse Design](https://neurips.cc/virtual/2026/loc/sydney/poster/150787) | PDE 인접 · 역설계 | 결정 소성 시뮬레이터를 평가기로 사용해 마그네슘 미세구조의 latent 역설계를 수행합니다. PDE 솔버 자체의 학습과 구분합니다. | [OpenReview](https://openreview.net/forum?id=fPIgwuSCOy) |
| #S2320 | [Walking the Hypercube: Unbiased Quantum Partition Functions Without the Matrix](https://neurips.cc/virtual/2026/loc/sydney/poster/148626) | 양자 · 통계물리 | 양자 스핀 Hamiltonian의 partition function을 행렬 구성 없이 random walk와 확률적 trace 추정으로 계산합니다. | [OpenReview](https://openreview.net/forum?id=wLHljLWRDA) |
| #S2416 | [PhysGuard: Fisher-Guided Gradient Projection for Sim-to-Real Neural PDE Surrogates](https://neurips.cc/virtual/2026/loc/sydney/poster/148249) | PDE · Sim-to-real | Fisher 정보로 물리 표현을 보호하면서 neural PDE surrogate를 실제 관측에 적응시킵니다. | [OpenReview](https://openreview.net/forum?id=zHUiR3DWyZ) |
| #S2417 | [PI-EDG: Physics-Informed Full-Space Electron Density Generation from Molecular Geometry](https://neurips.cc/virtual/2026/loc/sydney/poster/148293) | 양자 · 양자화학 | 분자 구조에서 전자밀도장을 생성하는 FNO-CNN 모델입니다. DFT의 반복 계산을 대체하는 근사를 목표로 합니다. | [OpenReview](https://openreview.net/forum?id=ywBY60es93) |
| #S2418 | [Independent Latents, Robust Neural Operators](https://neurips.cc/virtual/2026/loc/sydney/poster/148392) | PDE · Operator learning | 독립적인 latent 표현을 유도해 손상·잡음 센서에서 PDE 장 복원의 강건성을 높입니다. | [OpenReview](https://openreview.net/forum?id=yBABg3BBFr) |
| #S2419 | [Symplectic Neural Operators for Learning Infinite Dimensional Hamiltonian Systems](https://neurips.cc/virtual/2026/loc/sydney/poster/148541) | PDE · 구조 보존 | 무한 차원 Hamiltonian PDE의 symplectic 구조를 보존하는 operator와 장기 안정성을 분석합니다. | [OpenReview](https://openreview.net/forum?id=x7jCoj91Df) |
| #S2509 | [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://neurips.cc/virtual/2026/loc/sydney/poster/149922) | 기존 관심 후보 | 영상과 행동의 공동 학습 효과를 유지하면서 추론 중 미래 영상 생성을 생략하는 world action model. VLA·robotics 관심사와 생성모델의 실제 제어 활용을 잇는 추가 추천. | [OpenReview](https://openreview.net/forum?id=mBYJRAFq7D) |
| #S2814 | [Hybrid Neural World Models for Physical Dynamics](https://neurips.cc/virtual/2026/loc/sydney/poster/148875) | PDE · Surrogate와 오류 제어 | 반응-확산·압축성 Euler 등의 surrogate에서 오류 지도를 추출하고 필요할 때 기준 솔버로 전환합니다. | [OpenReview](https://openreview.net/forum?id=uWsmvC2jq5) |
| #S2909 | [Reinforcement Learning with Verifiable Physics: Post-training LLMs with Continuous Rewards](https://neurips.cc/virtual/2026/loc/sydney/poster/151548) | PDE · LLM 솔버 코드 생성 | 실행 가능성 검사와 연속 물리 정확도 보상으로 여러 PDE의 수치 솔버 코드를 생성하는 LLM을 RL 학습합니다. | [OpenReview](https://openreview.net/forum?id=ZopflnQLAZ) |
| #S3118 | [PDE-SSM: A Spectral State Space Approach to Spatial Mixing in Diffusion Transformers](https://neurips.cc/virtual/2026/loc/sydney/poster/149720) | PDE 인접 · 모델 구조 | 대류-확산-반응 PDE를 Fourier 영역에서 풀어 attention을 대체합니다. 응용 목표는 물리장 풀이가 아니라 이미지 생성입니다. | [OpenReview](https://openreview.net/forum?id=nunyVp7239) |
| #S3201 | [GauGal: Gaussian-Galerkin Electromagnetic Inverse Scattering Imaging](https://neurips.cc/virtual/2026/loc/sydney/poster/155117) | PDE · 전자기 역산란 | Gaussian primitive에 산란 방정식을 Galerkin 사영해 미분 가능한 전방 솔버와 유전율 복원을 구성합니다. | [OpenReview](https://openreview.net/forum?id=8HQ2ZpGXfE) |
| #S3318 | [PhySPRING: Structure-Preserving Reduction of Physics-Informed Digital Twins via Graph Neural Networks](https://neurips.cc/virtual/2026/loc/sydney/poster/150133) | PDE 인접 · 물리 모델 축소 | Spring–mass graph를 구조 보존하며 축소하는 물리 digital twin입니다. 초록상 PDE 직접 풀이 연구로 단정하지 않습니다. | [OpenReview](https://openreview.net/forum?id=kRm7mfbn8W) |
| #S4003 | [DIAGNO: Diagonal Spherical Neural Operators for Heterogeneous Earth Dynamics Modeling](https://neurips.cc/virtual/2026/loc/sydney/poster/154008) | PDE · 유체·지구계 Operator | 구면 spectral mode 간 상호작용으로 지구계의 비균질성을 반영하며 유체 시뮬레이션과 대기·해양 예측을 평가합니다. | [OpenReview](https://openreview.net/forum?id=GtXyIhzAqI) |
| #S4103 | [SympFNO: Structure-Preserving Fourier Neural Operators for Physical Surrogate Modeling](https://neurips.cc/virtual/2026/loc/sydney/poster/152328) | PDE · 구조 보존 | Fourier 공간과 물리 공간의 symplectic layer로 Hamiltonian PDE 장기 rollout을 개선합니다. | [OpenReview](https://openreview.net/forum?id=TtVLwbWHCn) |
| #S4301 | [Trivialized Generative Models on Lie Groups](https://neurips.cc/virtual/2026/loc/sydney/poster/152126) | 양자 인접 · 생성모델 | Lie algebra 경로를 Lie group으로 올리는 flow·consistency 모델입니다. 연속변수 양자계에서 동기화된 Sp(4,R) 데이터 평가가 포함됩니다. | [OpenReview](https://openreview.net/forum?id=VLKcHOqgkz) |
| #S4302 | [Learning to Assimilate: Amortized Control for Autoregressive Diffusion](https://neurips.cc/virtual/2026/loc/sydney/poster/152028) | PDE · 데이터 동화 | 고정된 autoregressive diffusion에 작은 controller를 학습해 관측을 동화하며 chaotic PDE와 날씨에서 평가합니다. | [OpenReview](https://openreview.net/forum?id=W4x1rXfdP2) |
| #S4617 | [Interactive 4D Volumetric Liquid Forecasting under Moving-Solid Interaction](https://neurips.cc/virtual/2026/loc/sydney/poster/155706) | PDE 인접 · 유체 예측 | 이동하는 고체에 따른 3차원 액체 속도장 예측입니다. 계면 상호작용·수송 결합·장기 안정화가 핵심입니다. | [OpenReview](https://openreview.net/forum?id=3Xq2VKLpwE) |
| #S4619 | [Importance-Weighted Operator Learning Under Probability Measure Shifts](https://neurips.cc/virtual/2026/loc/sydney/poster/156079) | PDE · Operator learning | 함수 공간에서 학습·시험 확률측도 차이를 importance weighting으로 보정하고 PDE benchmark에서 평가합니다. | [OpenReview](https://openreview.net/forum?id=0afkWPjBeM) |
| #S4803 | [Reformulating Neural Operators in d+1 Dimensions for Embedding Evolution](https://neurips.cc/virtual/2026/loc/sydney/poster/149558) | PDE · Operator learning | 보조 함수 차원을 도입해 embedding evolution을 학습하며 heat equation부터 Rayleigh–Taylor까지 평가합니다. | [OpenReview](https://openreview.net/forum?id=pD3kqLbub6) |
| #S4805 | [StreamPhy: Streaming Inference of High-Dimensional Physical Dynamics via State Space Models](https://neurips.cc/virtual/2026/loc/sydney/poster/149743) | PDE 인접 · 물리장 복원 | 불규칙한 희소 관측에서 SSM과 연속장 decoder로 온라인 물리장을 복원합니다. 초록만으로 지배 PDE 종류는 확인되지 않습니다. | [OpenReview](https://openreview.net/forum?id=ng9cOq8Ghi) |
| #S4903 | [What Arranges Features in Activation Space? Non-Classical Predictive Geometry in Next-Token Predictors](https://neurips.cc/virtual/2026/loc/sydney/poster/148855) | 양자 인접 · 표현 이론 | 고전·양자·일반화 확률 과정의 예측 상태 기하가 신경망 activation에 어떻게 나타나는지 분석합니다. | [OpenReview](https://openreview.net/forum?id=ufZDbHJ06x) |
| #S4924 | [OroPrecipBench: a km-scale benchmark for spatial precipitation downscaling over complex terrain](https://neurips.cc/virtual/2026/loc/sydney/poster/139041) | 기존 관심 후보 | 강수 생성·다운스케일링의 평가용 추천. 지형 효과와 극한 강수, 소스-타깃 분포 차이를 함께 점검해 픽셀 오차 개선이 실제 물리 구조 개선으로 이어지는지 살펴봅니다. | [OpenReview](https://openreview.net/forum?id=oIt8ejKQlL) |

## 제외·경계 사례

| 보드 | 제목 | 판단 |
|---|---|---|
| #S2302 | [QDMouse4M: A Multi-View 3D Mouse Spontaneous Behavior Dataset with Quantum-Dot Markers](https://neurips.cc/virtual/2026/loc/sydney/poster/139136) | Quantum-dot marker는 동물 자세 측정용 표지이며 양자 학습·양자 물리 계산 연구가 아님. |
| #S1804 | [SheafStain: Sheaf-Theoretic Schrödinger Bridge for Spatially and Biologically Coherent Virtual Staining](https://neurips.cc/virtual/2026/loc/sydney/poster/155872) | 고전적 Schrödinger bridge를 쓰는 가상 조직 염색. 양자 계산이나 물리 PDE 풀이가 아님. |
| #S911 | [Direct Estimation of Schrödinger Bridge Time-Series Drifts: Finite-Sample, Asymptotic, and Adaptive Guarantees](https://neurips.cc/virtual/2026/loc/sydney/poster/155581) | Schrödinger bridge drift의 통계적 추정 이론. 초록상 물리 PDE 풀이·양자 응용이 아님. |
| #S1312 | [Scaling Cheap Synthetic Pretraining Improves Indoor Radio-Map Prediction](https://neurips.cc/virtual/2026/loc/sydney/poster/150254) | Radio-map 사전학습으로 초록상 PDE 솔버 방법론이 아님. |
| #S3903 | [Manifold Embedding of Deep Image Features for Image Matching via Neural Adjoint Maps](https://neurips.cc/virtual/2026/loc/sydney/poster/149523) | 이미지 대응을 위한 manifold embedding. 미분기하 도구를 쓰지만 물리 PDE 풀이가 목적은 아님. |
| #S4013 | [PIU-CR: Physics-Informed Deep Unfolding Network with SAR-Optical Image Fusion for Cloud Removal](https://neurips.cc/virtual/2026/loc/sydney/poster/148379) | SAR-optical 영상 구름 제거. 물리 prior가 있으나 PDE 솔버 연구로 확인되지 않음. |
| #S2411 | [PHIONet: Port Hamiltonian Inertial Odometry Network](https://neurips.cc/virtual/2026/loc/sydney/poster/155933) | Port-Hamiltonian 관성 odometry. 양자계나 PDE 풀이 연구가 아님. |
| #S1703 | [Symmetry-Guaranteed Prediction of High-Order Tensor Properties for Crystalline Materials via Irreducible Decomposition](https://neurips.cc/virtual/2026/loc/sydney/poster/155311) | 결정의 고차 tensor 물성 예측. 초록상 양자 계산·PDE 솔버를 직접 다루지 않음. |
| #S4706 | [Graph Mamba Operator: A Latent Simulator for Interacting Particle Systems](https://neurips.cc/virtual/2026/loc/sydney/poster/153220) | 입자계·모션·로보틱스 latent simulator. 초록상 PDE 벤치마크나 양자 모델은 확인되지 않음. |

## 다음 방문에서 확인할 것

- 입구의 최신 보드 배치 및 취소·이동 여부.
- PDE 논문: 실제 방정식, boundary condition, forward/inverse 구분, 기준 수치 솔버, 오차·비용·OOD 일반화.
- 양자 논문: 고전 계산과 양자 회로의 역할, qubit 수, state preparation·측정·학습 비용 포함 여부.
