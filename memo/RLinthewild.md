# RL in the wild: principles of post-training that work in the real world

- **날짜:** 2026년 12월 6일 일요일, Sydney · AEDT (UTC+11)
- **공식 일정:** 14:00–16:00 — 대화에 제공된 일정 기준
- **장소:** Grand Ballroom B2–B3
- **유형 / 조직:** Expo Workshop / Baseten · Base Labs
- **공식 URL:** https://neurips.cc/virtual/2026/loc/sydney/180220
- **Base Labs:** https://labs.baseten.co/
- **작성일:** 2026년 12월 6일

> 발표 abstract, 현장 메모, 발표 중 나눈 RL 기초 Q&A, 관련 1차 자료를 함께 정리한 학습 노트이다. 발표의 축어록이 아니다. 아래의 **발표 안내**, **현장 메모**, **배경 설명**, **확인 필요**를 구분해서 읽는다. 논문·블로그 저자를 실제 발표자로 추정하지 않는다.
>
> 일정 주의: 제공된 공식 시간은 2시간이지만 abstract에는 “proposed format: 180 min”이 적혀 있었다. 현장에서는 25분 휴식 안내를 들었다. 이를 바탕으로 실제 종료 시간이나 전체 진행표를 임의로 복원하지 않는다.

## 목차

- [1. 발표의 중심 질문](#1-발표의-중심-질문)
- [2. Abstract의 네 가지 원칙](#2-abstract의-네-가지-원칙)
- [3. 현장에서 따라간 흐름](#3-현장에서-따라간-흐름)
- [4. RL 기초: 무엇을 관측하고 무엇을 학습하는가](#4-rl-기초-무엇을-관측하고-무엇을-학습하는가)
- [5. Critic, TD, GAE](#5-critic-td-gae)
- [6. LLM 정책과 SFT](#6-llm-정책과-sft)
- [7. Policy gradient](#7-policy-gradient)
- [8. Importance sampling과 PPO](#8-importance-sampling과-ppo)
- [9. GRPO와 그룹 통계](#9-grpo와-그룹-통계)
- [10. Reward 설계와 평가](#10-reward-설계와-평가)
- [11. Distillation, OPD, OPSD](#11-distillation-opd-opsd)
- [12. Gradient alignment reward](#12-gradient-alignment-reward)
- [13. Engineering RL at scale](#13-engineering-rl-at-scale)
- [14. 발표에서 가져갈 질문과 노트 방법](#14-발표에서-가져갈-질문과-노트-방법)
- [15. 확인이 필요한 현장 메모](#15-확인이-필요한-현장-메모)
- [16. 참고 자료](#16-참고-자료)
- [17. 추가 질문 및 후속 메모](#17-추가-질문-및-후속-메모)

## 1. 발표의 중심 질문

**벤치마크에서 좋아 보이는 post-training 방법을 실제 서비스의 학습과 배포에 가져가도 잘 작동하는가?**

발표 안내는 수학·코딩의 제한된 평가에서 얻은 결론이 법률, 금융, 의료, 생산성, 음성 등 다른 작업으로 그대로 일반화되지 않을 수 있다는 문제에서 출발한다. 좁은 환경, training–inference mismatch, 부정확한 reward가 실제 배포의 장애물이 된다.

대화에서 정리한 두 축은 다음과 같다.

| 축 | 핵심 질문 |
|---|---|
| **학습 신호** | 무엇을 잘했다고 평가하며, 그 신호가 실제 목표를 개선하는 gradient를 만드는가? |
| **시스템과 비용** | 그 신호를 얼마나 빨리 수집하고, 얼마의 계산으로 학습·배포할 수 있는가? |

OPSD와 gradient alignment 구간의 중심 질문은 이렇게 이해했다.

> SFT처럼 풍부한 지도 정보를 쓰면서 RL처럼 자신의 시도에서 배우려면 어떻게 해야 할까? 그렇게 만든 신호는 정답 능력을 가르치는가, teacher의 표현을 모방하게 하는가?

**이 질문은 현장 메모와 공개 분석 글을 연결한 해석**이다. 알고리즘 하나가 모든 도메인에서 우월하다는 결론으로 읽지 않는다.

앞선 세션과의 차이도 구분한다.

| 세션 / 사례 | 주로 바꾸는 대상 |
|---|---|
| [AI That Optimizes AI / TKCC](Dec6Sun-AIThatOptimizesAI.md) | 추론 실행 코드, kernel, 실행 설정 |
| Harnesses / LEAP | 도구, 기억, 탐색, 검증 등 agent 시스템 |
| RL in the wild | 경험과 보상으로 정책 파라미터를 업데이트하는 학습 과정 |

이들은 결합할 수 있지만, 코드를 탐색하거나 도구를 사용하는 반복이 항상 RL 학습인 것은 아니다.

## 2. Abstract의 네 가지 원칙

아래 네 항목은 **사용자가 제공한 abstract의 내용**이다. 오른쪽 설명은 이를 이해하기 위한 점검 예시이며, 모두 실제 발표 슬라이드에 등장했다고 주장하지 않는다.

| 원칙 | 이해를 위한 점검 예시 |
|---|---|
| 알고리즘을 바꾸기 전에 training stack의 정확성을 검증 | 토큰과 log-probability 정렬, loss mask, 정책 버전, reward 연결이 맞는가? |
| RL 환경의 reward hacking을 감사 | 점수가 오른 이유가 진짜 성공인가, 채점기의 허점인가? |
| pass@k와 group statistics로 학습 가능성을 미리 판단 | 현재 정책이 성공을 샘플링할 수 있는가? 그룹 안에 유용한 보상 차이가 있는가? |
| SFT·distillation과 RL의 상호작용을 이해 | 모범 답안으로 가르칠 부분과 직접 시도·평가할 부분은 무엇인가? |

Abstract는 **Loops**를 dense/MoE open model의 async RL용 Tinker-compatible training SDK로 소개하며, 다음 end-to-end 데모를 예고했다.

1. 환경과 reward 정의.
2. RL run 시작.
3. Rollout과 group을 실시간 점검.
4. Trace에서 reward hack 확인.
5. 학습 checkpoint를 inference endpoint에 배포.

이는 **데모 계획**이다. 현재 메모만으로 모든 단계의 실제 실행 결과를 확인했다고 기록하지 않는다. Tinker-compatible이라는 표현도 모든 기능·환경의 완전한 호환을 의미한다고 확대하지 않는다.

## 3. 현장에서 따라간 흐름

다음은 현장 메모에 남은 제목과 키워드이다. 정확한 시간순서나 슬라이드 번호 전체는 확보하지 못했다.

| 메모 | 이해한 질문 |
|---|---|
| What is OPSD? / continual learning / on-policy | 자신의 rollout에서 teacher의 지도를 받으면 새 능력을 배우면서 기존 능력을 유지할 수 있는가? |
| So where does the teacher disagree? | Teacher가 바꾸려는 것은 오류인가, 표현·스타일인가? |
| Tempting shortcuts in RL | 실제 목표를 평가하기보다 쉬운 대리 신호를 쓰면 무엇을 놓치는가? |
| Gradient alignment reward | 모범 답안과 gradient 방향이 가까우면 실제로 좋은 답인가? |
| Can the model still overfit? / correct vs incorrect figure | 대리 reward가 정확성과 분리될 수 있는가? |
| How well do gradient alignment rewards train? | 상관관계가 있는 신호를 실제로 최적화해도 성능이 좋아지는가? |
| Lessons for production RL | 성능만이 아니라 계산량, rollout 내용, 규모별 결과를 확인해야 하는가? |
| Part 4. Engineering RL at scale | 학습·생성·실행을 분리하고 가중치와 데이터를 어떻게 전달하는가? |

**정답과 오답의 reward 분포가 다르다는 것**과 **그 reward를 최적화하면 정답률이 오른다는 것**은 별도의 주장이다. 그래프를 볼 때 이 둘을 구분한다. 현재 기록에는 그래프의 축·수치·실험 조건이 없어 구체적인 결과를 복원하지 않았다.

## 4. RL 기초: 무엇을 관측하고 무엇을 학습하는가

이 절부터의 기본 수식은 **발표 이해를 위한 배경 설명**이다.

### 4.1 Notation과 환경 상호작용

| 기호 | 의미 |
|---|---|
| $t$ | 한 episode 안의 행동·토큰 순서 |
| $k$ | 정책 업데이트 반복 순서 |
| $s_t,a_t,r_t$ | 상태, 행동, 행동 직후의 즉시 보상 |
| $T,\gamma$ | 종료 단계, 할인율 |
| $\pi_\theta(a\mid s)$ | 파라미터 $\theta$를 가진 정책 |
| $G_t$ | 단계 $t$ 이후의 관측 return |
| $V^\pi,Q^\pi,A^\pi$ | 상태 가치, 행동 가치, advantage |
| $V_\phi$ | critic: 가치 함수를 근사하는 모델 |
| $\widehat A_t$ | 실제 업데이트에 쓰는 advantage 추정치 |
| $M$ | 같은 질문에서 생성한 답변 그룹의 크기 |
| $\rho_t$ | 후보 정책과 데이터 생성 정책의 확률비 |

정책 업데이트는 $\pi_{\theta_k}\to\pi_{\theta_{k+1}}$, 한 실행 안의 상태 변화는 $s_t\to s_{t+1}$로 구분한다. 유한 horizon에서 시간이 중요하면 $t$도 상태에 포함한다.

초기 상태 분포 $d_0$, 환경 kernel $P_{\rm env}$에 대해:

$$
s_1\sim d_0,\qquad
a_t\sim\pi_\theta(\cdot\mid s_t),\qquad
(s_{t+1},r_t)\sim P_{\rm env}(\cdot,\cdot\mid s_t,a_t).
$$

상태와 관측은 다를 수 있다. 전처리된 관측이 항상 환경의 완전한 Markov 상태는 아니다.

### 4.2 Reward, return, objective

$$
\boxed{G_t=\sum_{j=t}^{T}\gamma^{j-t}r_j},
\qquad
\boxed{J(\theta)=\mathbb E_{\tau\sim\pi_\theta}[G_1]}.
$$

$\tau$는 환경과 정책이 만든 trajectory이다. RL은 기대 누적 보상 $J$를 최대화한다. 유한 episode에서 $\gamma=1$도 가능하며, 무한 horizon에는 수렴 조건이 필요하다.

### 4.3 V, Q, A

$$
V^\pi(s)=\mathbb E_\pi[G_t\mid s_t=s],
\qquad
Q^\pi(s,a)=\mathbb E_\pi[G_t\mid s_t=s,a_t=a].
$$

$$
\boxed{A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)}.
$$

- **V:** 첫 행동부터 정책에 맡겼을 때의 기대 return.
- **Q:** 첫 행동만 $a$로 고정하고 이후 정책을 따랐을 때의 기대 return.
- **A:** 그 행동이 현재 정책의 평균보다 얼마나 좋은가?

따라서 이산 행동에서는:

$$
V^\pi(s)=\sum_a\pi(a\mid s)Q^\pi(s,a),
$$

$$
Q^\pi(s,a)=\mathbb E_{s',r\mid s,a}[r+\gamma V^\pi(s')].
$$

두 번째 식은 Bellman 관계이며, 종료 상태의 가치는 0이다. 연속 행동에서는 합을 적분으로 바꾼다.

### 4.4 분류를 혼동하지 않기

- **Model-based:** 환경의 변화 모델을 활용해 계획하거나 학습한다.
- **Model-free:** 환경 모델을 통한 계획 없이 경험으로 정책·가치를 학습한다.
- **On-policy / off-policy:** 학습에 사용하는 데이터의 생성 정책과 학습 대상 정책의 관계.
- **Online / offline:** 학습 중 새 경험을 수집하는지, 고정 데이터로 학습하는지의 구분.

LLM이나 critic이라는 신경망을 쓴다고 model-based가 되는 것은 아니다. 기본적인 PPO·GRPO는 model-free 정책 최적화 방법이다. SFT·증류는 RL과 조합할 수 있는 별도의 지도 학습 방식이다.

## 5. Critic, TD, GAE

### 5.1 Critic이란?

Actor는 행동을 생성하는 정책이다. Critic은 **현재 정책을 따르면 앞으로 얼마나 보상받을지**를 예측한다.

미래의 모든 경로를 적분하는 대신, rollout에서 모은 return으로 $V_\phi$를 회귀할 수 있다.

$$
\boxed{\mathcal L_V(\phi)=\mathbb E[(V_\phi(s_t)-G_t)^2]}.
$$

PPO에서는 보통 정책과 critic을 학습하며, 별도의 Q 네트워크 없이 advantage를 추정할 수 있다. Actor와 critic이 일부 파라미터를 공유하는 구현도 가능하다.

### 5.2 Monte Carlo advantage

$$
\boxed{\widehat A_t^{\rm MC}=G_t-V_\phi(s_t)}.
$$

최종 성공 여부만 보상으로 주고 $\gamma=1$이라 하자. Critic 예측이 0.4일 때 성공하면 $1-0.4=0.6$, 실패하면 $0-0.4=-0.4$이다. 이는 한 번의 noisy한 결과를 사용하는 추정이며 정확한 Q를 계산한 것은 아니다.

### 5.3 TD와 GAE

$$
\delta_t^{\rm TD}=r_t+\gamma V_\phi(s_{t+1})-V_\phi(s_t).
$$

$$
\boxed{\widehat A_t^{\rm GAE}
=\sum_{l=0}^{T-t}(\gamma\lambda)^l\delta_{t+l}^{\rm TD}},
\qquad 0\leq\lambda\leq1.
$$

실제 종료까지 수집하고 terminal value를 0으로 두면:

- $\lambda=0$: 한 단계 TD error.
- $\lambda=1$: $G_t-V_\phi(s_t)$로 망원합된다.

중간에서 잘린 rollout에는 마지막 상태의 가치로 bootstrap한다. **GAE는 advantage 계산을 단순화하는 트릭에 그치지 않고, 추정의 bias–variance를 조절한다.** [GAE 논문](https://arxiv.org/abs/1506.02438)

## 6. LLM 정책과 SFT

질문 $x$, 답변 $y=(y_1,\ldots,y_T)$에서 $y_t$는 토큰이고 $T$는 토큰 수이다. 자기회귀 생성에서는:

$$
s_t=(x,y_{<t}),\qquad a_t=y_t,
$$

$$
\pi_\theta(y\mid x)=\prod_{t=1}^{T}\pi_\theta(y_t\mid x,y_{<t}),
\qquad
\log\pi_\theta(y\mid x)=\sum_t\log\pi_\theta(y_t\mid x,y_{<t}).
$$

SFT는 질문–모범 답안 데이터셋 $D$의 $y^*$를 학습한다.

$$
\boxed{\mathcal L_{\rm SFT}(\theta)
=-\mathbb E_{(x,y^*)\sim D}\left[
\sum_t\log\pi_\theta(y_t^*\mid x,y_{<t}^*)\right]}.
$$

앞부분에도 모범 답안 토큰을 넣는 것이 teacher forcing이다. 직접 생성한 결과의 실제 성공을 평가하는 목적함수와는 다르다.

LLM의 sequence-level RL 목표는:

$$
\boxed{J_{\rm LLM}(\theta)
=\mathbb E_{x\sim D_x,\ y\sim\pi_\theta(\cdot\mid x)}[R(x,y)]}.
$$

**SFT는 좋은 답안을 재현하고, RL은 직접 시도한 결과의 보상을 높인다.** 둘의 적용 순서나 우열은 작업·데이터에 의존한다.

자기회귀 생성만 가능한 것은 아니다. Masked diffusion LM은 가려진 위치를 복원하는 반복을 사용한다. SFT는 학습 방식이고 autoregression/diffusion은 생성 방식이다. 이들의 RL 상태·행동 정의를 무조건 동일시하지 않는다. [LLaDA](https://arxiv.org/abs/2502.09992)

## 7. Policy gradient

정책과 환경이 만든 trajectory의 밀도에서 환경은 $\theta$에 직접 의존하지 않는다고 하자. 보상도 파라미터에 직접 의존하지 않고 미분·적분 교환이 가능하면:

$$
\nabla_\theta J
=\mathbb E\left[G_1\nabla_\theta\log p_\theta(\tau)\right]
=\mathbb E\left[G_1\sum_t\nabla_\theta\log\pi_\theta(a_t\mid s_t)\right].
$$

과거 보상을 제거하고 action-independent baseline을 빼면:

$$
\mathbb E_{a\sim\pi_\theta(\cdot\mid s)}
[b(s)\nabla_\theta\log\pi_\theta(a\mid s)]=0,
$$

$$
\nabla_\theta J
=\mathbb E\left[\sum_t\gamma^{t-1}A^{\pi_\theta}(s_t,a_t)
\nabla_\theta\log\pi_\theta(a_t\mid s_t)\right].
$$

배경 수식의 $\gamma^{t-1}$는 앞서 정의한 할인된 episode objective에 대응한다. LLM 설명에서 흔히 쓰는 $\gamma=1$에서는 사라진다.

독립적인 rollout $N$개에 대한 표본 형태는:

$$
\widehat g=\frac1N\sum_{n=1}^{N}\sum_{t=1}^{T_n}
\gamma^{t-1}\widehat A_{n,t}
\nabla_\theta\log\pi_\theta(a_{n,t}\mid s_{n,t}),
\qquad \theta\leftarrow\theta+\eta\widehat g.
$$

$\eta$는 학습률이다. 실제 알고리즘은 clipping, 정규화, optimizer 등을 추가한다.

**보상과 환경은 미분 가능하지 않아도 된다.** 테스트 통과 여부는 0/1이지만 사용할 수 있다. 이산 토큰 자체를 미분하지 않고 그 토큰의 로그확률을 미분한다. Advantage는 일반적으로 업데이트 동안 고정한다.

## 8. Importance sampling과 PPO

### 8.1 왜 목표 분포 p에서 직접 샘플링하지 않나?

직접 샘플링이 쉽다면 해도 된다. 다른 분포를 쓰는 이유는 다음과 같다.

1. 이미 비싸게 생성한 데이터를 재사용하고 싶다.
2. 목표 밀도는 평가할 수 있지만 그 분포에서 샘플 생성은 어렵다.
3. 중요한 희귀 사건을 더 자주 샘플링해 분산을 줄이고 싶다.

밀도 평가와 샘플 생성은 다른 문제이다.

$$
\boxed{\mathbb E_{z\sim p}[f(z)]
=\mathbb E_{z\sim q}\left[\frac{p(z)}{q(z)}f(z)\right]}.
$$

목표 적분에 기여하는 영역을 $q$가 덮어야 한다. 가중치 $p/q$가 일부 샘플에서 지나치게 커지면 분산 문제가 생긴다.

정규화 상수를 모르는 Bayesian posterior처럼 $p(z)=\widetilde p(z)/Z$인 경우에는:

$$
z_i\sim q,\qquad w_i=\frac{\widetilde p(z_i)}{q(z_i)},\qquad
\widehat\mu_{\rm SNIS}=\frac{\sum_iw_if(z_i)}{\sum_iw_i}.
$$

Self-normalized IS는 $Z$를 상쇄한다. 일반적으로 유한 표본에서 편향이 있으나 적절한 조건에서 일치성을 갖는다.

MCMC는 목표 분포를 정상분포로 갖는 chain을 만든다. Metropolis–Hastings의

$$
\alpha(z,z')=\min\left(1,
\frac{\widetilde p(z')q(z\mid z')}{\widetilde p(z)q(z'\mid z)}\right)
$$

는 **이동의 수락 확률**에 쓰인다. IS의 **샘플 가중치**와 역할이 다르다. PPO가 MCMC인 것은 아니다.

### 8.2 PPO의 ratio와 clipping

이번 데이터를 생성한 정책을 $\pi_{\rm old}=\pi_{\theta_k}$로 고정한다.

$$
\rho_t(\theta)=\frac{\pi_\theta(a_t\mid s_t)}{\pi_{\rm old}(a_t\mid s_t)}.
$$

분자는 이미 완성된 미래 정책이 아니라 **업데이트 중인 후보 정책**이다. 고정된 상태에서 행동 분포의 변화를 IS로 반영할 수 있다. 단, 이 비율만으로 새 정책의 전체 상태 방문 분포까지 보정되지는 않는다.

$$
\ell_\epsilon(\rho,A)
=\min\left(\rho A,\operatorname{clip}(\rho,1-\epsilon,1+\epsilon)A\right),
$$

$$
\boxed{J_{\rm PPO}(\theta)=\mathbb E_{\rm old}
[\ell_\epsilon(\rho_t(\theta),\widehat A_t)]}.
$$

| Advantage | 원하는 방향 | 추가 이득을 제한하는 지점 |
|---|---|---|
| 양수 | 행동 확률 증가 | $\rho>1+\epsilon$ |
| 음수 | 행동 확률 감소 | $\rho<1-\epsilon$ |

Clipping은 유리한 방향으로 이미 충분히 이동한 샘플을 더 밀어주는 유인을 줄인다. 확률비를 강제로 범위 안에 가두지는 않는다. 불리한 방향으로의 변화를 무조건 잘라 무시하는 것도 아니다.

초기에는 $\rho=1$이어도 그 gradient는 일반적으로 0이 아니다.

$$
\left.\nabla_\theta\rho_t(\theta)\right|_{\theta=\theta_k}
=\nabla_\theta\log\pi_{\theta_k}(a_t\mid s_t).
$$

PPO의 반복은 **rollout 생성 → critic으로 advantage 추정 → 고정된 데이터로 정책·critic 업데이트 → 새 rollout 생성**이다. [PPO](https://arxiv.org/abs/1707.06347)

## 9. GRPO와 그룹 통계

### 9.1 Critic 대신 같은 문제의 답변을 비교

$$
y_i\sim\pi_{\rm old}(\cdot\mid x),\qquad R_i=R(x,y_i),\qquad i=1,\ldots,M,
$$

$$
\bar R=\frac1M\sum_iR_i,\qquad
s_R=\sqrt{\frac1M\sum_i(R_i-\bar R)^2},\qquad
\boxed{\widehat A_i=\frac{R_i-\bar R}{s_R+\delta_{\rm num}}}.
$$

$\delta_{\rm num}$는 수치 안정화 상수이다. Outcome 방식은 같은 답변의 모든 토큰에 이 상대 점수를 적용한다. 각 prefix에서의 정확한 조건부 Q–V 추정은 아니다.

대표적인 목적함수 형태는:

$$
J_{\rm GRPO}=\mathbb E\left[
\frac1M\sum_i\frac1{T_i}\sum_t
\left(\ell_\epsilon(\rho_{i,t},\widehat A_i)-\beta\mathcal K_{i,t}\right)
\right].
$$

$T_i$는 답변 길이, $\mathcal K_{i,t}$는 reference KL 또는 그 추정치이다. 구현에 따라 KL 사용과 정규화가 다르다.

Clipping과 KL을 잠시 제외하면:

$$
\nabla_\theta J_{\rm simple}
=\frac1M\sum_i\frac1{T_i}\sum_t
\widehat A_i\rho_{i,t}\nabla_\theta
\log\pi_\theta(y_{i,t}\mid x,y_{i,<t}).
$$

**그룹 평균·표준편차 → advantage → gradient의 부호와 크기**로 연결된다. 업데이트 동안 보상과 그룹 통계는 detach하고, 다음 샘플링 시 새 정책의 통계를 얻는다.

유의할 점:

- 보상이 모두 같으면 이 advantage는 0이다. KL 등의 다른 신호는 남을 수 있다.
- 그룹 평균에 자기 보상이 포함되므로 독립 baseline과 추정량의 성질이 같지 않다.
- 표준편차 정규화는 질문 사이의 학습 가중치에도 영향을 준다.
- 길이 정규화 역시 단순한 sequence log-likelihood 합과 가중 방식이 다르다.

### 9.2 Process rewards

Outcome reward 외에 각 추론 단계에 보상을 줄 수 있다. 원래 GRPO의 process supervision 예에서는 단계별 보상을 표준화하고 이후 단계들의 신호를 합친다.

$$
\widetilde u_{i,j}=\frac{u_{i,j}-\mu_u}{\sigma_u+\delta_{\rm num}},\qquad
\widehat A_{i,t}=\sum_{j:\ b_{i,j}\ge t}\widetilde u_{i,j}.
$$

$u_{i,j}$는 답변 $i$의 단계 $j$ 보상, $b_{i,j}$는 그 단계의 마지막 토큰 위치이다. 모든 process-reward 방법이 이 공식을 쓰는 것은 아니다. [DeepSeekMath §4.1](https://arxiv.org/html/2402.03300v3)

### 9.3 Old policy와 reference policy

$$
\mathcal K_\theta(s)
=D_{\rm KL}(\pi_\theta(\cdot\mid s)\|\pi_{\rm ref}(\cdot\mid s))
=\sum_a\pi_\theta(a\mid s)\log\frac{\pi_\theta(a\mid s)}{\pi_{\rm ref}(a\mid s)}.
$$

| 기준 | 역할 |
|---|---|
| $\pi_{\rm old}$ | 데이터를 실제로 생성한 정책; ratio 분모 |
| $\pi_{\rm ref}$ | SFT checkpoint 같은 기준 행동; KL regularization |

PPO clipping은 한 번의 업데이트를 조절하고, reference KL은 기준 정책에서의 이탈에 비용을 부과한다. KL이 작다고 정확성이나 안전성이 보장되지는 않는다.

## 10. Reward 설계와 평가

### 10.1 보상의 시점과 출처는 다른 축

| 구분 | 예 |
|---|---|
| Outcome reward | 정답 여부, 최종 작업 성공 |
| Process reward | 풀이 단계의 타당성, 중간 목표 달성 |
| 검증기·규칙 | 코드 테스트, Lean 검증, 형식 체크 |
| 학습된 reward model | 사람의 선호를 학습한 점수 |
| LLM judge | 기준에 따른 모델 평가 |

최종 보상을 reward model로 계산할 수도 있고, 중간 단계를 규칙으로 검증할 수도 있다.

복합 보상의 설명용 예시는:

$$
R(x,y)=w_sR_{\rm success}(x,y)+w_fR_{\rm format}(x,y)-w_cC(x,y).
$$

$C$는 실행 비용이다. 가중치가 잘못되면 성공 대신 형식이나 짧은 답변만 최적화할 수 있다. 최적화 알고리즘의 정확성과 목표 정의의 정확성은 별개의 문제이다.

### 10.2 Pass@k와 그룹 신호

고정된 문제에서 각 시도가 독립이고 성공 확률이 $p$이면, $K$번 중 한 번 이상 성공할 확률은:

$$
\operatorname{pass@}K=1-(1-p)^K.
$$

문제마다 $p_x$가 다르면 전체 평균은 $\mathbb E_x[1-(1-p_x)^K]$이다. 전체 평균 성공률을 먼저 계산한 뒤 같은 식에 넣는 것과 일반적으로 다르다.

설명을 위한 추가 계산으로, 독립적인 binary reward $M$개가 성공·실패를 모두 포함할 확률은:

$$
1-p^M-(1-p)^M.
$$

너무 쉽거나 어려운 문제에서는 같은 보상만 나올 수 있다. 하지만 이것만으로 RL 성능을 예측할 수는 없으며 reward 품질, 비용, 다양성, 일반화도 봐야 한다. **발표자가 사용한 더 정교한 group statistics의 정확한 정의는 확보하지 못했다.**

## 11. Distillation, OPD, OPSD

### 11.1 증류되는 것은 무엇인가?

Teacher가 학생 답변을 요약·정제해 준다는 뜻으로만 이해하면 좁다. **Teacher의 예측·행동 정보를 student가 학습하도록 옮기는 과정**이다. 작은 모델로의 압축이 고전적 동기지만 student가 반드시 더 작아야 하는 것은 아니다.

고정된 teacher 분포 $p_T$와 student $q_\theta$ 사이의 대표적 손실:

$$
\mathcal L_{\rm KD}(\theta)
=\mathbb E_x[D_{\rm KL}(p_T(\cdot\mid x)\|q_\theta(\cdot\mid x))].
$$

$$
\nabla_\theta\mathcal L_{\rm KD}
=-\mathbb E_x\sum_zp_T(z\mid x)\nabla_\theta\log q_\theta(z\mid x).
$$

Teacher 출력을 고정하면 teacher 내부를 미분할 필요가 없다. 확률분포 대신 teacher가 생성한 답변만 받아 $-\log q_\theta(y_T\mid x)$로 학습하는 sequence-level distillation도 가능하다. 학습 방식은 SFT, 데이터 출처와 목적은 distillation으로 동시에 설명할 수 있다. [Knowledge distillation](https://arxiv.org/abs/1503.02531)

| 역할 | 무엇을 제공하는가? |
|---|---|
| Teacher | 따라 배울 출력·분포·행동 |
| Reward model / judge | 답변·행동이 얼마나 좋은지 점수 |
| Critic | 현재 정책으로 앞으로 얻을 return 예측 |

Teacher는 classifier, regressor, 생성 모델, ensemble, planner일 수 있다. 점수만 받아 RL을 하는 경우를 모두 distillation이라고 부르지는 않는다.

별도의 teacher 네트워크 없이 self-distillation을 할 수 있다. 사람을 신호의 출처로 쓰는 경우에는 모범 답안은 SFT, 행동 시연은 imitation learning, 선호는 preference learning/RLHF처럼 구체적으로 적는 편이 정확하다. 모든 인간 지도 학습을 자동으로 “human distillation”이라고 부르지는 않는다.

### 11.2 OPD와 OPSD

- **OPD:** student가 만든 rollout의 문맥에서 teacher에게 지도받는다.
- **OPSD:** 같은 모델에 추가 문맥을 주어 teacher 역할을 맡긴다.

예를 들어 student는 문제만 보고 풀이하고, teacher는 정답·풀이 $c$를 추가로 본다. 학습 반복 $k$에서 student rollout을 고정하고 $h_t=(x,y_{<t})$라 쓰면 대표적 token-level 목적함수는:

$$
\mathcal L_{\rm OPSD}^{(k)}(\theta)
=\mathbb E_{(x,c),\ y\sim q_{\theta_k}}
\left[\sum_t D_{\rm KL}
\left(q_\theta(\cdot\mid h_t)\|q_{\bar\theta_k}(\cdot\mid x,c,y_{<t})\right)\right].
$$

여기서는 수집한 prefix와 teacher target을 고정하여 학습하는 형태를 적었다. $\bar\theta_k$는 gradient를 차단한 teacher snapshot이고 refresh 방식은 구현에 의존한다. KL 방향과 학습 estimator도 문헌별로 확인해야 한다.

Baseten의 공개 분석은 **on-policy rollout을 쓴다는 사실만으로 teacher의 편향이 없어지지는 않는다**는 문제를 제기한다. 이는 특정 실험·분석의 결론이지 모든 OPSD 설정의 실패 정리가 아니다. [The bias of on-policy self-distillation](https://labs.baseten.co/articles/the-bias-of-on-policy-self-distillation)

### 11.3 Rejection sampling과의 차이

Rejection sampling fine-tuning은 후보 답변을 생성한 뒤 검증·채점으로 좋은 답을 골라 SFT 데이터로 사용한다. Online variant는 정책이 바뀌면 새 후보를 생성한다.

| 방법 | 주된 신호 |
|---|---|
| SFT | 제공된 모범 답안 |
| Rejection sampling fine-tuning | 생성한 후보 중 선별한 답안 |
| Distillation / OPSD | Teacher의 답변·분포 |
| PPO / GRPO | Rollout 보상으로 계산한 advantage |

Iterative SFT는 데이터를 갱신하며 지도학습을 반복한다는 넓은 표현으로, 구체적인 선별·수정 절차를 별도로 확인해야 한다. 이 방법들의 우열을 이름만으로 정하지 않는다.

## 12. Gradient alignment reward

### 12.1 정의

모범 답안 $y^*$와 학생 답변 $y$에 대해:

$$
g_\theta^*=\nabla_\theta\log q_\theta(y^*\mid x),\qquad
g_\theta(y)=\nabla_\theta\log q_\theta(y\mid x).
$$

$$
\boxed{r_{\rm align}
=\frac{\langle g_\theta(y),g_\theta^*\rangle}
{\|g_\theta(y)\|\,\|g_\theta^*\|}}.
$$

Norm이 0에 가까운 경우 안정화가 필요하다. 학생 답변의 확률을 높이는 방향과 모범 답안의 확률을 높이는 방향의 cosine similarity이다.

보상을 detach한 단순한 업데이트는:

$$
\Delta\theta=\frac\eta B\sum_{b=1}^{B}
\operatorname{stopgrad}(r_{{\rm align},b})g_\theta(y_b).
$$

$B$는 배치 크기이다. 보상 자체도 $\theta$에 의존하므로, 보상까지 미분하는 전체 목적함수의 gradient와는 구분해야 한다.

### 12.2 현장에 적었던 log-ratio 수식

모범 답안으로 한 번 학습한 파라미터를 $\theta'=\theta+\eta g_\theta^*$라 하면:

$$
\boxed{\log\frac{q_{\theta'}(y\mid x)}{q_\theta(y\mid x)}
=\eta\langle g_\theta(y),g_\theta^*\rangle+O(\eta^2)}.
$$

이것은 작은 step에 대한 Taylor 전개이다. 현장 메모의 `log q/q' ≈ eta`에는 gradient 내적이 빠져 있었고, 분자·분모를 뒤집으면 부호가 바뀐다. 이 관계는 **비정규화 내적**이며 cosine reward와 그대로 같지는 않다.

### 12.3 왜 실제 능력 개선과 다를 수 있나?

모범 답안의 확률을 높이는 방향에는 정답 정보뿐 아니라 문체·길이·표현 정보도 들어갈 수 있다. 그래서 다음은 따로 확인해야 한다.

1. 정답이 오답보다 높은 alignment reward를 받는가?
2. 이 reward로 학습하면 실제 정답률이 좋아지는가?
3. 학습에 쓰지 않은 문제와 도메인에서도 좋아지는가?
4. 추가 gradient 계산 비용을 포함해 다른 방법보다 효율적인가?

Baseten 글은 teacher 신호를 on-policy reward로 옮기는 이 접근에도 distillation의 문제가 남을 수 있다고 분석한다. [Can gradient alignment make supervision on-policy?](https://labs.baseten.co/articles/can-gradient-alignment-make-supervision-more-on-policy)

## 13. Engineering RL at scale

### 13.1 구성요소와 데이터 흐름

| 구성요소 | 역할 | 코드 과제 예 |
|---|---|---|
| Trainer | Loss와 gradient로 가중치 학습 | 정책·필요한 critic 업데이트 |
| Sampler | 모델로 답변·행동 생성 | 코드 후보 여러 개 생성 |
| Orchestrator | 작업 배정, 도구 호출, 결과 수집 | 실행 요청과 rollout 조립 |
| Sandbox | 코드·명령을 격리해서 실행 | 테스트 결과와 오류 반환 |
| 저장·배포 계층 | 새 가중치 전달 | Trainer checkpoint를 sampler에 로드 |

아래는 **현장 메모를 역할별로 풀어 쓴 개념도**이다. 실제 구현의 모든 연결과 서버 경계를 확인한 아키텍처 명세는 아니다.

```mermaid
flowchart TD
    T["Trainer · 가중치 학습"] -->|"새 가중치"| C["저장·배포 계층"]
    C -->|"가중치 로드"| S["Samplers · 답변 생성"]
    O["Orchestrator · 작업 관리"] -->|"문제·문맥"| S
    S -->|"답변·행동"| O
    O -->|"코드·명령"| B["Sandboxes · 실행"]
    B -->|"실행 결과·오류"| O
    O -->|"rollout·보상 등 학습 데이터"| T
```

보상 계산의 정확한 위치는 시스템마다 다르다. Sandbox가 테스트 결과를 반환하고 별도의 evaluator가 reward로 바꿀 수 있다. Sampler는 생성하고 sandbox는 실행한다.

### 13.2 Full fine-tuning과 LoRA

Full fine-tuning은 전체 가중치를 학습한다. LoRA는 기본 가중치 $W$를 고정하고:

$$
\boxed{W_{\rm eff}=W+\frac\alpha r BA},
\qquad
A\in\mathbb R^{r\times d_{\rm in}},\quad
B\in\mathbb R^{d_{\rm out}\times r}
$$

의 작은 행렬을 학습한다. 여기서 $r$은 rank, $\alpha/r$는 scaling이다. 즉시 보상 $r_t$와 다른 기호이다.

$$
\text{Full: }d_{\rm out}d_{\rm in}
\qquad\text{vs.}\qquad
\text{LoRA: }r(d_{\rm in}+d_{\rm out}).
$$

Trainable parameter와 optimizer 상태를 줄이고, sampler가 기본 모델을 공유하면 adapter만 전송할 수 있다. 기본 모델의 저장과 forward 계산이 없어지는 것은 아니다. [LoRA](https://arxiv.org/abs/2106.09685)

### 13.3 Async RL과 정책 버전

Trainer가 업데이트하는 동안 sampler가 계속 생성하면 그 rollout은 이전 정책에서 나왔을 수 있다. 따라서 다음을 관리해야 한다.

- 어떤 정책 버전이 생성했는가?
- 당시 선택한 토큰의 log-probability는 무엇인가?
- 현재 정책과 얼마나 떨어져 있는가?
- 너무 오래된 데이터를 어떻게 제한하거나 보정하는가?

PPO ratio의 분모는 실제 데이터를 생성한 정책이어야 한다. 수식이 맞아도 버전·토큰·mask가 잘못 연결되면 다른 계산을 하게 된다.

Loops의 공식 소개도 trainer, inference engine, rollout orchestration과 async RL을 연결한다. 정확한 off-policy 허용 범위와 동기화 구현은 별도 확인 대상이다. [Loops SDK](https://www.baseten.co/blog/introducing-the-baseten-loops-sdk/)

## 14. 발표에서 가져갈 질문과 노트 방법

### 14.1 Production RL을 볼 때의 점검 순서

다음은 발표와 대화를 바탕으로 정리한 학습용 체크리스트이다.

1. **목표:** 최적화하는 reward가 실제 작업 성공을 반영하는가?
2. **데이터:** 현재 정책이 유용한 성공·실패 경험을 생성할 수 있는가?
3. **신호:** Advantage나 teacher 신호가 무엇을 강화하는가?
4. **구현:** 토큰, log-probability, mask, 정책 버전이 맞는가?
5. **일반화:** 훈련 reward 밖의 평가에서도 좋아지는가?
6. **비용:** 같은 compute·wall-clock·환경 호출 예산에서도 유리한가?
7. **과정:** 최종 점수뿐 아니라 실제 rollout을 확인했는가?

특히 continual learning에서는 새 과제 성능과 기존 능력 유지를 같이 평가해야 한다. SFT가 항상 망각하고 RL은 항상 보존한다는 보편 법칙으로 읽지 않는다.

### 14.2 정보가 많을 때 남길 최소 노트

```text
[슬라이드 제목 또는 사진]
주장: 무엇이 된다고 / 안 된다고 말했나?
근거: 비교 대상, 그래프 축, 실험 조건은?
조건: 어떤 모델, 과제, reward, 계산 예산인가?
질문: 이해되지 않거나 납득되지 않은 연결은?
```

시간이 없으면 사진과 질문 한 줄을 남긴다. LLM에는 다음처럼 요청하면 좋다.

> 슬라이드의 주장과 실험 근거를 구분하고, 내가 적은 추측을 따로 표시해 줘. 왜 이 결과로 그 결론이 나오는지 설명해 줘.

## 15. 확인이 필요한 현장 메모

| 현장 기록 | 현재 상태 / 확인할 것 |
|---|---|
| `Hinton context?` | 일반적인 knowledge distillation 배경과 관련될 수 있으나 실제 발언·인용은 확인 필요 |
| `ICLR paper` | 제목·저자·URL 미확인. 특정 OPSD 논문으로 임의 지정하지 않음 |
| `linear extrapolation` | 위 Taylor 관계와의 연결 가능성은 있으나 정확한 슬라이드 맥락은 확인 필요 |
| `When RL algorithm, clean environment, objective` | 완전한 문장과 주장 확인 필요 |
| `Per unit of compute` | 계산량 대비 성능 비교로 이해. 사용한 compute 지표·예산은 확인 필요 |
| `Always check rollouts` | 실제 생성·행동 과정 점검이라는 현장 메모 |
| `A bad trade...` | 비용–성능인지 bias–variance인지 등 비교 대상 확인 필요 |
| `Gains vanish at scale` / OPSD 이점 감소 | 현장에서 기록한 주장. 모델·평가·baseline 확인 전 일반 법칙이나 반비례 법칙으로 쓰지 않음 |
| `correct vs incorrect figure` | 그래프 사진, 축, 분포, 효과 크기 필요 |
| Memory `16B vs ~2B` | 단위 미확인. billion parameters인지 bytes/parameter인지 단정하지 않음 |
| Parameters to transfer `100 vs <2%` | 전체 가중치와 adapter 전송 비교로 보임. 정확한 단위·분모·설정 확인 필요 |
| `Runs per sample: 1, Many` | 원문이 `sampler`인지부터 확인 필요 |
| `BDN (cloud storage)` | 약어 풀네임 미확인. 개념도에는 저장·배포 계층으로만 표시 |
| 25분 휴식 | 현장에서 안내를 들었다는 기록. 정확한 시작·종료 시각은 미기록 |

Memory 수치의 설명용 가능성: 일부 mixed-precision Adam 구성에서는 파라미터당 모델 2 bytes + gradient 2 bytes + FP32 master weight 4 bytes + 두 optimizer state 8 bytes = 16 bytes로 계산할 수 있다. **이는 슬라이드 수치의 확정 해석이 아니다.** Activation, KV cache, sharding, quantization까지 포함한 총 메모리와도 다르다.

## 16. 참고 자료

### 발표와 직접 관련된 자료

- [공식 세션](https://neurips.cc/virtual/2026/loc/sydney/180220) — 시간·장소·abstract는 대화에 제공된 내용을 사용.
- [Base Labs](https://labs.baseten.co/)
- [The bias of on-policy self-distillation](https://labs.baseten.co/articles/the-bias-of-on-policy-self-distillation)
- [Can gradient alignment make supervision on-policy?](https://labs.baseten.co/articles/can-gradient-alignment-make-supervision-more-on-policy)
- [Introducing Baseten Loops](https://www.baseten.co/blog/introducing-the-baseten-loops-sdk/)

### 이해를 위한 기본 문헌

- [Spinning Up: Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html)
- [Spinning Up: Kinds of RL Algorithms](https://spinningup.openai.com/en/latest/spinningup/rl_intro2.html)
- [Spinning Up: Policy Optimization](https://spinningup.openai.com/en/latest/spinningup/rl_intro3.html)
- [PPO — Schulman et al.](https://arxiv.org/abs/1707.06347)
- [GAE — Schulman et al.](https://arxiv.org/abs/1506.02438)
- [DeepSeekMath / GRPO](https://arxiv.org/abs/2402.03300)
- [InstructGPT / RLHF](https://arxiv.org/abs/2203.02155)
- [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531)
- [LoRA](https://arxiv.org/abs/2106.09685)
- [Large Language Diffusion Models / LLaDA](https://arxiv.org/abs/2502.09992)

## 17. 추가 질문 및 후속 메모

- [ ] OPSD의 teacher disagreement는 정답 수정과 표현 변경을 어떻게 분리해 측정했는가?
- [ ] Gradient alignment의 계산 비용을 포함해 어떤 baseline과 비교했는가?
- [ ] 정답·오답 alignment 분포가 실제 RL 학습 성능을 얼마나 예측하는가?
- [ ] 모델 규모별 OPSD 결과의 reward·평가 데이터·예산은 동일했는가?
- [ ] Group statistics 중 pass@k 외에 유용했던 지표는 무엇인가?
- [ ] LoRA와 full fine-tuning의 성능 차이와 동기화 비용은 어떻게 측정했는가?
- [ ] Async RL에서 어느 정도의 policy staleness를 허용하는가?
- [ ] 실제 Loops 데모의 실행 결과와 코드 URL 추가.

<!-- 이후 슬라이드, 논문 링크, 실험 결과, 질문을 이 아래에 추가한다. -->
