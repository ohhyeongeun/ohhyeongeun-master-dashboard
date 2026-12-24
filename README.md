# 오현근 연구·오픈소스 대시보드 (`ohhyeongeun-master-dashboard`)

청주대학교 지적학과 오현근(Hyeon-Geun Oh, [ORCID: 0009-0007-6327-2520](https://orcid.org/0009-0007-6327-2520))의 공개 학술 워킹 페이퍼(Zenodo DOI), 오픈소스 저장소, 업스트림 기여(PR) 및 시민천문 관측 현황을 한눈에 볼 수 있는 **공개 정적 웹 대시보드**입니다.

- **라이브 데모 (GitHub Pages):** https://ohhyeongeun.github.io/ohhyeongeun-master-dashboard/
- **통합 허브:** https://ohhyeongeun.github.io/ohhyeongeun-hub/

## 주요 구성

- **개요:** 프로필, 관심 분야(공간정보 · LX · 오픈소스 연구), KPI 요약 및 파이프라인 차트
- **연구·논문:** Zenodo DOI 발급 완료 11편 + 발급 대기 1편(`stellar-lifting-aestivation-limits-paper`) 검색·필터링 및 DOI 복사
- **오픈소스·PR:** 주요 공개 저장소/라이브 웹 프로젝트 및 업스트림 PR 기여(`formal-conjectures`, `sherlock`, `electricitymaps-contrib`, `pykrx`, `FinanceDataReader`)
- **분산 컴퓨팅·관측:** Tailscale + Dask mTLS 아키텍처 연구 요약, Exoplanet Watch WASP-103 b 분석 현황, HamoniKR OS 고수준 방어적 보안 검토 안내
- **공개 작업 현황:** 브라우저 `localStorage` 기반 로컬 체크리스트

## 보안 및 검증 안내

- **민감 정보 제외:** 개인 금융/자산 정보, 사설 네트워크 IP, 로컬 파일 경로, 비공개 저장소 내부 정보, 이메일, 개인 일정 등 모든 민감·개인 정보는 공개 저장소에서 완전히 제외되었습니다.
- **Lean 4.37.1 검증 범위:** 표기된 Lean 4.37.1 형식 검증은 정의된 모형의 **내부 논리 불변량(internal logical invariants)** 만을 확인하며, 외부의 실증적 타당성이나 시장·암호학적 안전성을 보증하지 않습니다.

## 라이선스 및 AI 보조 고지

- **라이선스:** 소스 코드 및 웹 템플릿은 **MIT License**, 문서 및 서술 콘텐츠는 **CC-BY-4.0**을 따릅니다.
- **AI 보조 고지:** 이 대시보드의 UI 구성, 문서화 및 배포 자동화 스크립트 작성 과정에서 AI 보조 도구를 활용했습니다. 수록된 DOI, 저장소 링크 및 공개 사실관계는 검증된 공개 정보에 기반합니다.
