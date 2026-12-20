const projects = [
  {
    "id": "CASE-019",
    "title": "ESTsecurity Partner Engineer Training Portal",
    "cat": [
      "security",
      "ops",
      "content"
    ],
    "tools": [
      "Notion",
      "ASM",
      "ALYac",
      "PMS",
      "IA",
      "EDR",
      "Technical Enablement"
    ],
    "period": "2026",
    "summary": "파트너 엔지니어용 제품별 구축·점검·장애 대응 자료를 한곳에 모으고 교육 흐름을 정리했습니다.",
    "impact": "반복 문의와 자료 탐색 시간을 줄이고, 파트너 엔지니어가 현장에서 동일한 기준으로 구축·점검·장애 대응을 수행할 수 있는 셀프서비스형 기술지원 포털 구축"
  },
  {
    "id": "CASE-018",
    "title": "ASM Linux DB Migration & Closed-Network Operations",
    "cat": [
      "linux",
      "security",
      "ops"
    ],
    "tools": [
      "ASM",
      "Rocky Linux",
      "MariaDB",
      "Backup / Restore",
      "Fileset",
      "Offline Network"
    ],
    "period": "2026",
    "summary": "ASM 서버의 OS 재구축과 DB 이관을 위해 MariaDB 백업·복원, 파일셋 반입, 설정 파일 검증, 서비스 기동 순서와 사후 점검 절차를 실습하고 가이드로 정리했습니다.",
    "impact": "폐쇄망과 OS 전환 환경에서도 데이터 정합성과 서비스 연속성을 확인할 수 있도록 작업 전 백업부터 DB 복원·SERVER_KEY 확인·클라이언트 통신 검증까지 표준 절차화"
  },
  {
    "id": "CASE-017",
    "title": "ASM6 Kubernetes Deployment Validation",
    "cat": [
      "linux",
      "security",
      "ops"
    ],
    "tools": [
      "ASM6",
      "Kubernetes",
      "K3s",
      "Salt",
      "MariaDB",
      "Swagger",
      "Rocky Linux 9"
    ],
    "period": "2026",
    "summary": "Rocky Linux 기반 ASM6 단일 서버를 구축하고 Pod·Service·MariaDB·스케줄러·클라이언트 업데이터 상태를 검증했습니다. 설치 과정에서 발생한 bootstrap, 버전 불일치, 파일서버 경로 이슈를 재현하고 점검 흐름을 정리했습니다.",
    "impact": "신규 아키텍처의 설치 성공 여부를 화면 확인에만 의존하지 않고 Kubernetes 리소스·Salt state·DB 데이터·업데이트 로그로 교차 검증하는 기술지원 체크리스트 구축"
  },
  {
    "id": "CASE-016",
    "title": "EP Technical Support & Custom SQL Reporting",
    "cat": [
      "security",
      "ops"
    ],
    "tools": [
      "ASM",
      "PMS",
      "MariaDB",
      "SQL",
      "SIEM View",
      "Log Analysis"
    ],
    "period": "2026",
    "summary": "제품 설치·통신·업데이트·정책 적용 이슈를 로그와 DB 구조를 기준으로 분석하고, 고객 요구에 맞춘 소프트웨어 설치 현황·사용자 자산 정보·SIEM 연동용 사용자 정의 SQL을 작성했습니다.",
    "impact": "단순 증상 대응을 넘어 조회 컬럼·검색 조건·탐지 이력 유무를 반영한 재사용 가능한 쿼리와 점검 절차로 기술지원 품질과 응답 일관성 향상"
  },
  {
    "id": "CASE-015",
    "title": "AI Packet Traffic Risk Reviewer",
    "cat": [
      "network",
      "security",
      "ops"
    ],
    "tools": [
      "Python",
      "Streamlit",
      "PCAP/PCAPNG",
      "DNS/HTTP/TLS",
      "IOC Matching",
      "FortiGate Log",
      "Zeek Log"
    ],
    "period": "2026",
    "summary": "PCAP/PCAPNG 기반 네트워크 트래픽을 분석해 IP·Port·Protocol·DNS·HTTP·TLS 흐름과 IOC 후보를 추출하고, 룰 기반 탐지 및 AI 스타일 보안 위험 요약 리포트를 제공하는 패킷 분석 보조 도구를 제작했습니다.",
    "impact": "민감한 PCAP 파일은 외부 서버에 업로드하지 않도록 로컬 Windows 분석 버전과 샘플 데이터 기반 Streamlit 웹 데모 버전을 분리 설계한 보안 운영 자동화 프로젝트",
    "demo": "https://ai-packet-traffic-risk-reviewer.streamlit.app/",
    "code": "https://github.com/h970920/ai-packet-traffic-risk-reviewer"
  },
  {
    "id": "CASE-014",
    "title": "AI WMS QR Asset Management System",
    "cat": [
      "ops",
      "security",
      "content"
    ],
    "tools": [
      "React",
      "JavaScript",
      "QR Code",
      "WMS",
      "SQL Schema",
      "Vercel",
      "AI-assisted Prototyping"
    ],
    "period": "2026",
    "summary": "이화산업 WMS QR코드 파레트 자산관리 시스템은 창고 내 파레트와 자산을 QR코드 기반으로 등록·조회·관리하고, 입고·보관·출고 흐름에 맞춰 위치와 상태를 추적할 수 있도록 구현한 현장형 업무 자동화 웹앱입니다.",
    "impact": "WMS 운영 화면, QR 기반 식별 구조, 파레트·자산 데이터 모델, 입출고 상태 관리 흐름을 설계하고 Vercel을 통해 배포한 AI-assisted 프로토타이핑 프로젝트",
    "demo": "https://ewha-wms-ver-02.vercel.app/"
  },
  {
    "id": "CASE-013",
    "title": "AI Firewall Policy Risk Reviewer",
    "cat": [
      "network",
      "security",
      "ops"
    ],
    "tools": [
      "FortiGate",
      "Firewall Policy",
      "CSV Import",
      "Risk Scoring",
      "JavaScript",
      "Security Automation"
    ],
    "period": "2026",
    "summary": "FortiGate 방화벽 정책 CSV를 업로드하면 ANY 정책, 광범위한 출발지·목적지, 위험 포트, 과도한 서비스 허용, 미사용 정책 후보를 자동 탐지하고 정책별 위험도와 개선 우선순위를 시각화하는 웹 솔루션을 제작했습니다.",
    "impact": "수작업 중심의 방화벽 정책 검토 업무를 자동화 가능한 구조로 전환하고, 보안 감사·ISMS 증적·정책 정비 업무에 활용 가능한 포트폴리오 산출물로 구현",
    "demo": "https://h970920.github.io/firewall-policy-risk-reviewer/"
  },
  {
    "id": "CASE-012",
    "title": "AI-Powered IT Asset Management System",
    "cat": [
      "ops",
      "security",
      "content"
    ],
    "tools": [
      "HTML",
      "CSS",
      "JavaScript",
      "CSV Import",
      "AI Rules",
      "Asset Dashboard",
      "GitHub Pages"
    ],
    "period": "2026",
    "summary": "IT 자산 데이터를 CSV로 업로드하면 자산 유형, 사용 상태, 점검 필요 여부, 리스크 등급을 자동 분류하고 대시보드 형태로 시각화하는 AI 기반 IT 자산관리 웹 솔루션을 제작했습니다.",
    "impact": "IT 자산 현행화, 불용자산 식별, 보안 점검 우선순위 산정, 자산관리 업무 자동화 가능성을 포트폴리오 프로젝트로 구현",
    "demo": "https://h970920.github.io/ai-it-asset-manager/"
  },
  {
    "id": "CASE-001",
    "title": "FortiGate 기반 L4 분리 및 무중단 배포",
    "cat": [
      "network",
      "security"
    ],
    "tools": [
      "FortiGate",
      "Virtual Server",
      "SSL Offloading",
      "Rolling Deploy"
    ],
    "period": "2025.05.28",
    "summary": "운영 서비스의 중단을 최소화하기 위해 배포 대상 서버를 로드밸런서에서 분리하고, 신규 버전 배포와 상태 검증 후 다시 등록했습니다.",
    "impact": "서비스 중단 없이 백엔드 서버 교체 및 기능 개선, 인증서·방화벽 정책·VIP 구조 유지"
  },
  {
    "id": "CASE-002",
    "title": "PCI BO 사이트 로드밸런싱 및 접근통제 작업",
    "cat": [
      "network",
      "security"
    ],
    "tools": [
      "FortiGate",
      "Real Server",
      "Health Check",
      "VIP",
      "SSL Certificate"
    ],
    "period": "2024.10.01~10.07",
    "summary": "SSL 인증서 Import, Real Server 구성, HTTP Health Check, HTTPS Virtual Server 생성, 방화벽 정책 생성 및 로그 확인을 통해 PCI BO 사이트 로드밸런싱을 구현했습니다.",
    "impact": "로드밸런싱 구현 및 서버 로그 확인, 허가받은 사용자만 접근 가능한 보안 구조 검토"
  },
  {
    "id": "CASE-003",
    "title": "SSL-VPN 서버 접속 장애 분석 및 정책 수정",
    "cat": [
      "network",
      "security"
    ],
    "tools": [
      "FortiGate",
      "SSL VPN",
      "SSH",
      "Routing"
    ],
    "period": "2026",
    "summary": "SSL VPN에서 내부 서버 접속이 지연되는 원인을 라우팅·방화벽 정책·서버 상태 순으로 좁히고, 정책의 송신 인터페이스를 바로잡아 연결을 확인했습니다.",
    "impact": "VPN 사용자 내부 서버 접근 장애 원인 식별 및 FortiGate 정책 기준 정비"
  },
  {
    "id": "CASE-004",
    "title": "PowerEdge R450 / Rocky Linux EPP 서버 긴급 복구",
    "cat": [
      "linux",
      "ops"
    ],
    "tools": [
      "Rocky Linux 8.6",
      "XFS",
      "xfs_repair",
      "Emergency Mode"
    ],
    "period": "2025.11.03",
    "summary": "XFS 파일시스템 손상으로 Emergency Mode에 진입한 내부망 관리 서버에 콘솔 접속 후 /home 볼륨 상태를 확인하고 xfs_repair를 수행했습니다.",
    "impact": "Emergency Mode 해제, /home 마운트 복구, 네트워크 인터페이스 확인까지 복구 절차 수행"
  },
  {
    "id": "CASE-005",
    "title": "Linux OS 보안설정 및 서버 인수인계 가이드",
    "cat": [
      "linux",
      "security"
    ],
    "tools": [
      "Linux",
      "SSH",
      "SELinux",
      "sudoers",
      "bashrc",
      "crond"
    ],
    "period": "2024.09.21",
    "summary": "로케일·타임존, KVM 디스크 마운트, yum 설정, 불필요 계정 삭제, 서비스 계정 권한, SSH 취약 알고리즘 비활성화, PermitRootLogin no, 세션 타임아웃 등 OS 보안 설정 기준을 문서화했습니다.",
    "impact": "서버 운영 일관성 확보 및 신규 담당자 인수인계 가능 수준의 기준 정리"
  },
  {
    "id": "CASE-006",
    "title": "FortiGate UTM 정책 생성 및 운영 표준화",
    "cat": [
      "network",
      "security"
    ],
    "tools": [
      "FortiGate",
      "IPv4 Policy",
      "TCP Service",
      "Policy Order"
    ],
    "period": "2025",
    "summary": "운영서버 접근을 위한 출발지·도착지·서비스 포트·스케줄·정책 순서 기준을 정리해 방화벽 정책 생성 절차를 표준화했습니다.",
    "impact": "정책 생성 시 누락·순서 오류를 줄이는 운영 가이드 확보"
  },
  {
    "id": "CASE-007",
    "title": "임직원 보안 가이드북 및 SESP 보안 교육자료 제작",
    "cat": [
      "security"
    ],
    "tools": [
      "Canva",
      "ISMS",
      "SESP",
      "DRM",
      "DLP"
    ],
    "period": "2024.10",
    "summary": "PC 보안, 업무환경 보안, DRM, 매체 승인, 파일 반출, 출력 워터마크, 외부 네트워크 접근 안내 등 임직원 대상 보안 인식 제고 자료를 제작했습니다.",
    "impact": "신규 입사자 및 임직원의 보안 솔루션 이해도와 예외처리 신청 프로세스 인지 강화"
  },
  {
    "id": "CASE-008",
    "title": "그룹웨어 회의실 예약 시스템 개선 기획",
    "cat": [
      "ops"
    ],
    "tools": [
      "Groupware",
      "Process Design",
      "Resource Management"
    ],
    "period": "2025",
    "summary": "후너스빌딩 실제 회의실 구성에 맞춰 회의실 정보를 정비하고, 다날핀테크·페이프로토콜·제프 3개 법인 간 통합 예약 DB 연동을 기획했습니다.",
    "impact": "예약 충돌 방지 및 공유 자원 운영 효율 개선 방향 도출"
  },
  {
    "id": "CASE-009",
    "title": "근태관리대장 Excel 자동화 운영 매뉴얼",
    "cat": [
      "ops"
    ],
    "tools": [
      "Excel",
      "VBA",
      "S1ESP",
      "Attendance Data"
    ],
    "period": "2025",
    "summary": "근태 Raw 데이터 자동 불러오기, DB 시트 누적, 출결부 자동 업데이트, 개인별/전체 근태 분석 기능을 갖춘 근태관리대장 사용법을 문서화했습니다.",
    "impact": "월별 근태 데이터 처리와 분석 업무의 반복 작업 감소"
  },
  {
    "id": "CASE-010",
    "title": "PayProtocol GitBook Help Center 웹페이지 구축",
    "cat": [
      "ops",
      "content"
    ],
    "tools": [
      "GitBook",
      "Figma",
      "Canva",
      "Notion"
    ],
    "period": "2025.02~05",
    "summary": "card.payprotocol.io 및 help.payprotocol.io GitBook 웹페이지 개발과 콘텐츠 구성을 100% 담당했습니다. 카드 서비스 소개, 사용법, FAQ, 사용자 안내 문서를 서비스 흐름에 맞춰 정리했습니다.",
    "impact": "사용자 가이드 접근성 향상 및 서비스 안내 체계 구축"
  },
  {
    "id": "CASE-011",
    "title": "Paycoin YouTube 채널 운영 및 영상 콘텐츠 제작",
    "cat": [
      "content"
    ],
    "tools": [
      "YouTube",
      "Canva",
      "Video Editing",
      "Shorts"
    ],
    "period": "2025",
    "summary": "Paycoin 유튜브 채널을 직접 관리하며 쇼츠 영상과 16:9 형식의 안내·홍보 영상을 포함해 약 24편의 영상 제작 및 편집에 참여했습니다.",
    "impact": "복잡한 서비스 기능을 일반 사용자가 이해하기 쉬운 영상 콘텐츠로 전환"
  }
];
