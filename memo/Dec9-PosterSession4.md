# Sydney Poster Session 4 · 양자와 PDE

12월 9일 수요일, Hall 1–4. 세션 17:00–20:00 AEDT, 개인 방문 17:15–19:00. [시드니 세션](https://neurips.cc/virtual/2026/loc/sydney/session/137648)

공개 프로그램 사본 1,011건의 제목과 영어 초록을 검색하고 관련 후보의 초록을 검토했다. 표는 당시 검토 후보 중 24편을 보드 숫자순으로 보여준다. 양자화학 평가나 연산자 이론처럼 간접적인 연결은 구분 열에 표시했다. 공식 페이지 직접 조회가 차단되어 당일 변경은 현장 확인이 필요하다. [검토한 프로그램 사본](https://github.com/ark1st/neurips2026-schedule/blob/main/data/papers/s137648.js)

**12월 10일 정정** NOCL(논문 ID 151141)은 [Session 5의 #S4607](Dec10-PosterSessions5-6.md)에서 찾았다.

| 보드 | 포스터 | 구분 | 초록에서 볼 점 |
|---|---|---|---|
| #S200 | [Slowly Annealed Langevin Dynamics: Theory and Applications to Training-Free Guided Generation](https://neurips.cc/virtual/2026/loc/sydney/poster/155034) | 사용자 추가 · Diffusion / Langevin | 시간 감속으로 변화하는 목표 분포를 추적하는 SALD와, diffusion의 training-free guidance 편향을 보정하는 VA-SALD를 제안하고 KL 미분 부등식으로 수렴을 분석합니다. 저자: Atsushi Nitanda, Dake Bu, Yueming LYU, Tanya Veeravalli. |
| #S201 | [Beyond Langevin: Sampling Multimodal Densities using the Witten Laplacian on 1-forms](https://neurips.cc/virtual/2026/loc/sydney/poster/155804) | PDE · 샘플링 | 1-form의 Witten PDE에서 전이 경로를 찾는 입자법으로 다봉분포를 샘플링합니다. |
| #S1105 | [Mechanistic Interpretability with Sparse Autoencoder Neural Operators](https://neurips.cc/virtual/2026/loc/sydney/poster/156118) | 연산자 인접 | Fourier neural operator를 희소 autoencoder에 적용해 영상 특징의 위치와 해상도 전이를 분석합니다. |
| #S1213 | [NOFE – Neural Operator Function Embedding](https://neurips.cc/virtual/2026/loc/sydney/poster/149024) | 연산자 인접 | 격자와 무관한 함수 임베딩을 학습하고 ERA5 기후장의 국소 구조 보존을 평가합니다. |
| #S1707 | [A Systematic Evaluation of Co-folding Model Representations for Small-Molecule Learning](https://neurips.cc/virtual/2026/loc/sydney/poster/154961) | 양자화학 인접 | 분자 표현 평가에서 양자화학 물성으로 학습한 표현과 co-folding 표현의 상보성을 비교합니다. |
| #S1711 | [Transferable SCF-Acceleration through Solver-Aligned Initialization Learning](https://neurips.cc/virtual/2026/loc/sydney/poster/151820) | 양자화학 | Hamiltonian·밀도행렬 초기값을 SCF 반복을 통해 학습하여 전자구조 계산을 가속합니다. |
| #S1718 | [Position: Machine Learning Models for Reaction Transition States Deserve Better](https://neurips.cc/virtual/2026/loc/sydney/poster/140045) | 양자화학 | 양자화학 계산으로 예측한 전이 상태가 목표 반응과 연결되는지 검증합니다. |
| #S1817 | [Scaling Storm-Resolving Atmospheric AI Simulation to the Entire Planet](https://neurips.cc/virtual/2026/loc/sydney/poster/155879) | 기존 관심 후보 | 확률적 생성모델과 비교할 결정론적 대기 에뮬레이터입니다. 고해상도 물리 시뮬레이션의 국소성·격자 표현·rollout 편향을 살펴보며 SciML 수치해석 관점의 기준점으로 읽으세요. |
| #S2200 | [Derived Fields Increase the Recoverable Information in Budgeted Neural PDE Surrogate](https://neurips.cc/virtual/2026/loc/sydney/poster/152570) | PDE · 유체 | 저장 예산 아래 속도장과 와도장을 어떻게 보존해야 Navier–Stokes surrogate 예측이 개선되는지 분석합니다. |
| #S2201 | [Variational Monte Carlo for Quantum Excited States via Nested Low-Rank Approximation](https://neurips.cc/virtual/2026/loc/sydney/poster/152810) | 양자 · PDE | 변분 Monte Carlo와 저랭크 근사로 분자 전자 Schrödinger 방정식의 들뜬 상태를 구합니다. |
| #S2202 | [Physics-Informed Functional Tucker Method with RKHS Factors for Sparse Spatiotemporal Reconstruction](https://neurips.cc/virtual/2026/loc/sydney/poster/152965) | PDE · 역문제 | 센서가 없는 위치의 PDE 잔차를 이용해 희소 관측에서 시공간장을 Tucker 모델로 복원합니다. |
| #S2203 | [LDD-RFM: Learnable Domain Decomposition for Random Feature Models via Variable Projection](https://neurips.cc/virtual/2026/loc/sydney/poster/152971) | PDE · 영역 분할 | 공간별 스케일이 다른 PDE 해에 맞춰 random feature 모델의 영역 분할을 학습합니다. |
| #S2205 | [Posterior-First Neural PDE Simulation: Inferring What Downstream Tasks Need from a Single Field](https://neurips.cc/virtual/2026/loc/sydney/poster/155188) | PDE · 역추정 | 관측장 하나로부터 후속 과제에 필요한 상태의 사후분포를 추정하고 rollout에 사용합니다. |
| #S2206 | [Distillation of Foundation Models for Time-dependent PDEs](https://neurips.cc/virtual/2026/loc/sydney/poster/155669) | PDE · 증류 | 시간 의존 PDE foundation model의 예측 능력을 작은 모델로 옮기는 TREX를 평가합니다. |
| #S2207 | [Approximation of Maximally Monotone Operators : A Graph Convergence Perspective](https://neurips.cc/virtual/2026/loc/sydney/poster/155734) | 연산자 인접 · 이론 | 미분 연산자를 포함한 불연속·집합값 연산자의 근사를 그래프 수렴으로 정식화합니다. |
| #S2303 | [First-Order Trajectory Matching: Fast Ensemble Predictions of Chaotic, Turbulent, Stochastic Systems](https://neurips.cc/virtual/2026/loc/sydney/poster/150161) | PDE · 앙상블 | 일차 궤적 매칭으로 확률 동역학과 PDE의 앙상블 예측 비용을 줄입니다. |
| #S2305 | [GEMS-3D: A Large-Scale 3D Gravity, Electrical, Magnetic, and Seismic Earth Simulation Dataset for Multimodal Geophysical Learning](https://neurips.cc/virtual/2026/loc/sydney/poster/139492) | PDE 인접 · 역문제 벤치마크 | 동일한 3차원 지질 구조에서 중력·전기·자기·지진 관측을 생성해 다중물리 역문제를 평가합니다. |
| #S2306 | [PINNeval: A Comprehensive Evaluation Standard for Physics-Informed Neural Networks](https://neurips.cc/virtual/2026/loc/sydney/poster/139466) | PDE · PINN 평가 | 물리정보 신경망의 수치 성능을 비교하는 평가 기준을 제시합니다. |
| #S2409 | [Q-Residual Physics: Hamiltonian-Structured Quantum Residual Learning for Embodied Dynamics](https://neurips.cc/virtual/2026/loc/sydney/poster/150528) | 양자 · QML | 접촉·마찰 같은 물리 모드를 qubit에 대응시켜 기준 동역학의 잔차를 학습합니다. |
| #S4305 | [Chance-constrained Flow Matching for High-Fidelity Constraint-aware Generation](https://neurips.cc/virtual/2026/loc/sydney/poster/150205) | PDE · 제약 생성 | 확률 제약을 둔 flow matching을 PDE 지배 물리계의 생성에 적용합니다. |
| #S4524 | [Adaptive multiscale operator correction via learned spectral subspace and physics-informed optimization.](https://neurips.cc/virtual/2026/loc/sydney/poster/149265) | PDE · 다중스케일 | 신경 연산자의 초기 해를 문제별 spectral subspace에서 물리 제약으로 보정합니다. |
| #S4722 | [From Density Matrices to Phase Transitions in Deep Learning: Spectral Early Warnings and Interpretability](https://neurips.cc/virtual/2026/loc/sydney/poster/150936) | 양자 인접 · 방법 차용 | 양자화학의 축약 밀도행렬에서 착안한 지표로 신경망 학습의 위상 전이를 추적합니다. |
| #S4824 | [The Alternation Depth Principle for Neural Operator Design](https://neurips.cc/virtual/2026/loc/sydney/poster/150135) | PDE · 연산자 설계 | PDE 우변에 필요한 국소·비국소 연산 교대 횟수를 neural operator의 깊이 선택과 연결합니다. |
| #S4826 | [Learning Discrete Riemannian Metrics for Physical Fields with Cochain-Frame Equivariance](https://neurips.cc/virtual/2026/loc/sydney/poster/150499) | PDE · 물리장 | 격자의 위상 항등식을 보존하면서 계량을 학습하고 유체·전자기·CFD에서 평가합니다. |

## #S200 저자 정보 (2026-12-10 확인)

기존 방문 목록에 포함된 SALD 논문. [Atsushi Nitanda 홈페이지](https://sites.google.com/site/atsushinitanda/home)에서 NTU College of Computing and Data Science 부교수, A*STAR CFAR Principal Scientist 및 Group Lead를 확인했다. 연구 분야는 stochastic/distribution/mean-field optimization, sampling, optimal transport, generative AI, statistical learning theory. 현장 발표자 개인의 신원은 저자 목록만으로 확정하지 않음.

연구 연결: Langevin 동역학, KL 기반 수렴 분석, 분포 최적화와 diffusion guidance. PDE·확률과정 관점에서 논의하기 좋은 주제.
