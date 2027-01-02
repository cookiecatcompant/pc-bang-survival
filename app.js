/* =========================================================
   PC방에서 살아남기 — v6.0.8 (오프라인 단일 번들 · 손도면 24석 매장 + 🚬 흡연실)
   v6.0.8: 🔓 로그인은 선택! — 필수 로그인 게이트 제거(게스트도 홈 → ▶ 출근하기 즉시 시작) + ⚠️ 비로그인 삭제 위험 경고
         · 홈 계정 영역 앰버 경고 배너(#guest-warn): "⚠️ 비로그인 상태예요! 앱·브라우저 데이터나 쿠키를 지우면 기록·돈·직원이 사라질 수 있어요." + [🔐 로그인 · 회원가입으로 저장하기] → #auth-modal
         · 비로그인 게스트가 이 세션에서 처음 ▶ 출근하기를 누르면 가벼운 경고 모달(#guest-start-modal) 1회: [로그인하고 저장하기] / [⚠️ 경고 알고 그대로 시작] · '다시 보지 않기' 체크(localStorage)
         · 로그인 완료 시 경고 배너 자동 숨김 · 기존 자동 로그인(pcbang_auth) · 게스트→회원가입 기록 승계 · Render 실시간 🌙 버틴 일수 · 💰 부유도 랭킹 100% 보존 · 캐시 버스팅 v=6.0.8
   v6.0.7: ✏️ 랭킹·프로필·정산 문구 변경 — 🌙 버틴 일수 · 💰 부유도
         · 사용자에게 보이는 랭킹 탭·순위표·내 기록·프로필 칩·정산/타이틀 버튼·무한 모드 토스트·게임 방법 문구를 새 이름으로 교체
         · 기록 단위 표시 '밤' → '일' (예: 🌙 6일 · 💰 ₩1,558,692) · 동점 기준 문구도 새 이름으로
         · API(sort=nights/money · best_nights/best_money · /leaderboard) · localStorage 키(pcbang_*) · JSON 필드명은 기존 기록 호환을 위해 그대로
         · 캐시 버스팅 v=6.0.7
   v6.0.6: 🚪 퇴장 출구 버그 수정 — 손님·빌런·퇴실자는 흡연실이 아니라 '진짜 정문(입구)'으로만 퇴장!
         · 원인: v6.0 퇴장 경로 목표가 (0, 8.35)~(0, 8.95) = 흡연실 문 앞 복도 → 흡연실을 출구로 쓰고 그 자리에서 소멸
         · 퇴장 경로 = exitPathFrom(x,z): A* 정문(doorSpawn) → 정문 문턱(EXIT_OUT, z 10.82) 순서로만 · 대기 손님 이탈(sendGuestAway)도 동일
         · despawn 안전장치: exitZoneNear(정문 출구 영역) 안에서만 씬에서 제거 · 워치독 고착 퇴장도 정문으로 재경로 후 정문에서만 제거
         · 흡연실 안에서 쫓겨나는 빌런(미성년 흡연)도 흡연실 문 → 복도 → 로비 → 정문 순서로만 퇴장
         · 🕹️ 홈 화면 '게임 허브' 버튼 — 웹은 https://cookiecatcompant.github.io/ · 피클 미니앱은 pickle://mini-app?id=57b910ba-0f4b-4bf7-9d62-128b0def6ea6
         · 🔒 로그인 필수 — 출근하기·다음 날·재도전은 로그인/회원가입 완료 후 자동 시작 (홈·게임 허브는 항상 열림 · 서버 장애/오프라인일 때만 아주 작은 '오프라인 임시 출근' 우회 버튼)
         · 🔐 자동 로그인(로그인 유지) — 토큰을 localStorage['pcbang_auth']에 영구 저장 · 새로고침/재접속 시 자동 복원 + /me 검증 · 로그아웃 버튼을 누를 때만 삭제 · 캐시 버스팅 v=6.0.6
   v6.0.5: 🧑‍🍳 봇 직원(주방 조리 알바) 음식 조리 소요 시간 = 정확히 5초!
         · BOT_COOK_TIME = 5.0 — 조리 시작 시 cookT/cookDur = 5.0 (기존 9.5~13초) · 화구 진행 바가 5초 동안 0%→100%
         · 조리 완료 후 다음 주문 시작까지 대기(nextCook 6.5~9초)는 그대로 · 상점 카드·게임 방법 안내 갱신 · 캐시 버스팅 v=6.0.5
         · 🪙 PC방 이용 요금 1시간 = ₩1,500 (TIME_SCALE.pcRatePerHour = 1500) — 시간계산 키오스크 간판·벽 포스터(1시간 1,500 / 3시간 4,500)·키오스크 멘트도 ₩1,500로 통일! 정산표 '좌석 이용 수익' 행 실제 요금 동적 표시 · 홍보 배너 +33% = 정확히 ₩2,000/h
   v6.0.4: 🧾 한 손님(좌석)당 상한(일반 음식1·민원1·빌런짓0 / 빌런 음식2·민원2·빌런짓1) · 🧬 입장 시 정체성(가족 유형) 고정 — 퇴장까지 변신 없음 · 정문 워크인 빌런 · 몰래 잼민이 비니+꼬마
   v6.0.3: ✂️ 직원 일급(매일 차감) 시스템 제거 — 하루 정산 때 직원 수만큼 빠지던 일급 차감을 완전히 삭제!
         · 직원 6명은 채용비 1회 지불 후 평생 근무(채용비·느린 알바생 속도 유지) · 정산표 '직원 일급 지급' 행 제거
         · 재료 원가 20% · 음식 환불 차감은 그대로 · 상점 카드·게임 방법의 일급 표기 정리 · 캐시 버스팅 v=6.0.3
   v6.0 대규모 확장팩:
         · 3종 빌런 패밀리 15종 추가 — 🧒 잼민이 패밀리 6종(음료수 쏟기·술래잡기·은신술·알바 방해·수학문제내기·가로막기)
           · 👩 아줌마 패밀리 4종(냄새나는 한식-홍어/김치/청국장·트름·훈수·코골기)
           · 😎 비행청소년 패밀리 5종(욕설·떠들기·방해·삥뜯기·싸움) + 기존 6종 유지(빈도·동시 발생 여유롭게)
         · 음식 메뉴 10종 추가 — 🍳 조리 3종(계란 볶음밥·냉동치킨·냉동 만두: 볶기/튀기기/찜) + 🍿 과자 패러디 7종(새우꽝·포커칩·오육쯔·미쭈·감자꽝·원스틱·프링긁스: 빠른 서빙)
         · 2027년 최저시급 10,700원 반영 — 내 기본 시급 10,700원 (직원 일급 차감은 v6.0.3에서 제거됨)
         · 상점 신규 아이템 4종 — ⚡ 부스터(60초 이동+35%·조리 UP·네온 트레일) · 🧪 멘탈 청심환(하트+1·최대 3) · 🧴 빌런 퇴치제(활성 빌런 1명 즉시 퇴치) · 🖥️ 컴퓨터 업그레이드(Lv.1~5 영구, 렉/장비 고장 민원 감소)
         · 💨 먼지 쌓임 시스템 — 바닥/책상 옆 먼지 뭉치(최대 3개) 2탭 청소 +₩1,000 · 청소 알바 자동 정리
         · 🚬 흡연실 유리 부스 구역 + 전용 빌런 3종(꽁초 투기·문 열어놓고 피우기·미성년자 몰래 흡연)
   v5.6: ⏱ 한 판 5분(현실 1분=게임 1시간 · 18:00~23:00 = 300초, 18:00~21:59 자유입장 240초 → 22:00 신분증 검사 → 22:00~22:59 야간 단속 60초 → 23:00 정산)
         · 👤 로그인 시스템(클라우드 저장 · 자동 동기화) + 🏆 실시간 공유 랭킹 — 🌙 버틴 일수(최고 일차) · 💰 부유도(누적 벌어들인 돈)
         · 게스트 플레이 가능(로그인 전엔 로컬에만 저장) · 로그인 시 로컬↔클라우드 안전 병합(최고기록 MAX · 고용/해금 합집합)
         · 정산·구매·해금·초기화 등 localStorage 변화 시 디바운스 자동 저장 · 네트워크 오류 시 조용히 로컬 유지
   v5.5.1: 🥷 22:00 이후 희귀 이스터에그 '몰래 들어온 잼민이' — 22시 이후 잼민이가 뽑히면 약 28% 확률로만 등장(나머지는 다른 성인 빌런 재추첨)
         · 검정 비니 변장(3D·2D) + 전용 대사 + '🛑 퇴실! 몰래 잼민이!' 미니게임 → 스탬프 '현장 적발! 퇴실 완료!' + 단속 보너스 +₩3,000 → 원래 자리가 아닌 입구(문)로 쪼르르 퇴장!
         · 🕕 근무 시간 18:00 ~ 23:00 (게임 5시간 = 현실 300초 = 한 판 5분 · 현실 1분=게임 1시간) · 22:00 야간 단속 방송 · 23:00 퇴근 정산 · HUD 배지 '자유입장 / 야간 단속'
   v5.5: 🤡 신규 진상 빌런 5종 순환 등장 — 아줌마 외부 음식(🍱) · 키보드 난장판(⌨️) · 게임 데타(🎮)
         · 유해 사이트(PG 안전 모자이크 🚨) · 잼민이 뛰어 다니기(🏃 작은 R6가 통로 질주) + 각각 직접 대응 미니게임!
         · 진상 빈도 추가 하향(첫 등장 62→74초, 간격 50→62초, 동시 2명 Day6부터)
         · 🪑 좌석(구역) 단계 확장·해금 — 1일차 기본 A열(1~5번) 5석만 오픈, 상점에서 B(₩25,000)·C(₩65,000)·D(₩120,000) 확장!
         · 잠긴 구역은 어둡게 꺼진 톤 + '준비 중 · 확장 가능' 바닥 라벨/테이프 + COLLIDERS 유지 + 손님·주문·민원·빌런 스폰 0
   v5.4: 📱 화면 완전 고정 — 조이스틱/캔버스 드래그 때 iOS Safari 페이지 스크롤·바운스·핀치줌 100% 차단
         · touchmove 락(스크롤 가능한 모달/드로어 내부만 통과) · gesture/dblclick/contextmenu 차단 · 스크롤 가드
         · viewport minimum-scale=1.0 + maximum-scale=1.0 + user-scalable=no + viewport-fit=cover
   v5.3: ⏳ 손님 인내심 ↑(주문 +70%·민원 +75%·신분증 +60%) · 화나는(샷건) 손님 간격 2배↓·동시 1~2명
         · 단일 충돌 엔진 COLLIDERS(원-대-사각형 push-out + 서브스텝) · 2D 깊이 정렬(책상 가림) · 정통 R6 캐릭터
         · 로블록스형 동적 플로팅 조이스틱 · 콜라 따르기 2.17배 빠르게(적정선 여유 +5%p)
         · 홈 메뉴(출근하기·고용 상점·게임 방법·소리 ON/OFF·기록 칩) · 플레이 중 🏠 홈 복귀
   v5.2: 🛠️ 직접 수리 미니게임 5종(재부팅·마우스/키보드 교체·에어컨·소음 주의·영수증/휴지/충전)
         · 민원접수·주문 모니터를 조리실 안쪽(서쪽 −X, 법선 −0.85/0/+0.52)으로 회전(3D·2D 동일, 글씨 미반전)
         · 조이스틱 전면 수리(window 포인터 추적·멀티터치·pointercancel/blur 복귀·벽/책상 슬라이딩·항상 ON)
         · 바닥/좌석 클릭 이동·탭 리플 완전 제거 → 가까이서 뜨는 우하단 상황 버튼(조리·서빙·수리·청소·검사·POS)
   v5.1: 조리실 입장 가능 구역 오픈(조리대 4화구 ↔ 열린 통로 ↔ 모니터 카운터) · A↔B·B↔C·C↔D 세로 통로 열림
         · 둥근 모서리 캐릭터(3D 공용 라운드 박스 + 2D 베벨/라운드 면) · 조이스틱 ON/OFF 토글(pcbang_joy_enabled)
   v5: 3D R6 캐릭터(WebGL + 2D 다면체 투영) · 가상 조이스틱 · 카운터 POS 주문·민원 대기열
       · 비싼 직원 고용 상점(서빙·청소/조리/야간매니저) · 24석 손도면 매장
   Three.js r149 (로젤 three.min.js) + DOM 오버레이 UI
   v2: 이마을 R6 캐릭터 · 라면 조리 미니게임 · 전국 주소 신분증 · 얼굴 대조
       프로시져럴 노이지/노멀맵 · 소프트 섯도 · 조리/식사 파티크
   ========================================================= */
(function () {
'use strict';

/* =========================================================
   방어 0) THREE(three.min.js)가 아예 로드되지 못한 환경(NO_THREE)에서도
   게임 로직·씬 구성 코드가 그대로 돌도록 최소 호환 스텁(ThreeLite)을 제공.
   실제 화면은 Canvas2D 쿼터뷰 폴백 렌더러(#gl2d)가 그립니다.
   ========================================================= */
function makeThreeLite() {
  function V3(x, y, z) { this.x = x || 0; this.y = y || 0; this.z = z || 0; }
  V3.prototype.set = function (x, y, z) { this.x = x; this.y = y; this.z = z; return this; };
  V3.prototype.setScalar = function (s) { this.x = s; this.y = s; this.z = s; return this; };
  V3.prototype.copy = function (v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; };
  V3.prototype.length = function () { return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z); };
  V3.prototype.normalize = function () { var l = this.length() || 1; this.x /= l; this.y /= l; this.z /= l; return this; };
  V3.prototype.project = function () { return this; };
  function V2(x, y) { this.x = x || 0; this.y = y || 0; }
  V2.prototype.set = function (x, y) { this.x = x; this.y = y; return this; };
  function Color(c) { this._hex = 0xffffff; if (c !== undefined) this.setHex(c); }
  Color.prototype.setHex = function (h) {
    if (typeof h === 'string') {
      var s = h.replace('#', '');
      if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
      var n = parseInt(s, 16);
      this._hex = isFinite(n) ? (n & 0xffffff) : 0xffffff;
      return this;
    }
    this._hex = (h | 0) & 0xffffff; return this;
  };
  Color.prototype.set = function (h) { return this.setHex(h); };
  Color.prototype.getHex = function () { return this._hex; };
  Color.prototype.setHSL = function (h) {
    h = ((h % 1) + 1) % 1;
    var r = 0, g = 0, b = 0;
    for (var i = 0; i < 3; i++) {
      var k = (h * 6 + (2 - i) * 2) % 6;
      var v = Math.round(255 * (0.55 - 0.3 * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
      if (i === 0) r = v; else if (i === 1) g = v; else b = v;
    }
    this._hex = (r << 16) | (g << 8) | b; return this;
  };
  Color.prototype.getStyle = function () { return 'rgb(' + ((this._hex >> 16) & 255) + ',' + ((this._hex >> 8) & 255) + ',' + (this._hex & 255) + ')'; };
  Color.prototype.copy = function (c) { this._hex = c && c._hex !== undefined ? c._hex : 0xffffff; return this; };

  function Obj3D() {
    this.position = new V3(); this.rotation = new V3(); this.scale = new V3(1, 1, 1);
    this.children = []; this.parent = null; this.visible = true; this.userData = {};
  }
  Obj3D.prototype.add = function (c) { if (c) { c.parent = this; this.children.push(c); } return this; };
  Obj3D.prototype.remove = function (c) { var i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parent = null; } return this; };
  Obj3D.prototype.traverse = function (fn) { fn(this); for (var i = 0; i < this.children.length; i++) this.children[i].traverse(fn); };
  Obj3D.prototype.rotateX = function (a) { this.rotation.x += a; return this; };
  Obj3D.prototype.lookAt = function () {};
  Obj3D.prototype.updateProjectionMatrix = function () {};
  Obj3D.prototype.getWorldPosition = function (t) {
    var x = 0, y = 0, z = 0, o = this, g = 0;
    while (o && g++ < 16) { if (o.position) { x += o.position.x || 0; y += o.position.y || 0; z += o.position.z || 0; } o = o.parent; }
    if (t && t.set) t.set(x, y, z);
    return t || new V3(x, y, z);
  };
  function Group() { Obj3D.call(this); }
  Group.prototype = Object.create(Obj3D.prototype);
  function Scene() { Obj3D.call(this); this.background = null; this.fog = null; }
  Scene.prototype = Object.create(Obj3D.prototype);
  function Mesh(geo, mat) { Obj3D.call(this); this.isMesh = true; this.geometry = geo; this.material = mat; this.castShadow = false; this.receiveShadow = false; this.renderOrder = 0; }
  Mesh.prototype = Object.create(Obj3D.prototype);
  function Points(geo, mat) { Obj3D.call(this); this.isPoints = true; this.geometry = geo; this.material = mat; this.frustumCulled = true; this.renderOrder = 0; }
  Points.prototype = Object.create(Obj3D.prototype);
  function PerspectiveCamera(fov, aspect, near, far) {
    Obj3D.call(this); this.fov = fov || 50; this.aspect = aspect || 1; this.near = near || 0.1; this.far = far || 1000;
  }
  PerspectiveCamera.prototype = Object.create(Obj3D.prototype);
  function Light() { Obj3D.call(this); }
  Light.prototype = Object.create(Obj3D.prototype);
  function DirectionalLight(c, i) {
    Light.call(this); this.color = new Color(c); this.intensity = i; this.castShadow = false;
    this.shadow = {
      mapSize: { width: 512, height: 512 },
      camera: { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 500, updateProjectionMatrix: function () {} },
      bias: 0, normalBias: 0, map: null
    };
  }
  DirectionalLight.prototype = Object.create(Light.prototype);
  function PointLight(c, i) { Light.call(this); this.color = new Color(c); this.intensity = i; }
  PointLight.prototype = Object.create(Light.prototype);
  function HemisphereLight(c, g, i) { Light.call(this); this.intensity = i; }
  HemisphereLight.prototype = Object.create(Light.prototype);
  function Fog(c, n, f) { this.color = new Color(c); this.near = n; this.far = f; }

  function Attr(arr, item) {
    this.array = arr || new Float32Array(0); this.itemSize = item || 3;
    this.count = Math.floor(this.array.length / this.itemSize); this.needsUpdate = false;
  }
  Attr.prototype.getX = function (i) { return this.array[i * this.itemSize]; };
  Attr.prototype.getY = function (i) { return this.array[i * this.itemSize + 1]; };
  Attr.prototype.getZ = function (i) { return this.array[i * this.itemSize + 2]; };
  Attr.prototype.setXYZ = function (i, x, y, z) { this.array[i * this.itemSize] = x; this.array[i * this.itemSize + 1] = y; this.array[i * this.itemSize + 2] = z; return this; };
  function Geo(params) { this.attributes = {}; this.parameters = params || {}; }
  Geo.prototype.setAttribute = function (n, a) { this.attributes[n] = a; return this; };
  Geo.prototype.computeVertexNormals = function () {};
  Geo.prototype.computeBoundingBox = function () {};
  Geo.prototype.dispose = function () {};
  function BoxGeometry(w, h, d) {
    var g = new Geo({ width: w, height: h, depth: d });
    g.attributes.position = new Attr(new Float32Array(0), 3);
    return g;
  }
  BoxGeometry.prototype = Object.create(Geo.prototype);
  function anyGeo(name) {
    return function () { return new Geo({ type: name }); };
  }
  function Tex(img) {
    this.image = img || null; this.needsUpdate = false; this.encoding = 3001; this.anisotropy = 1;
    this.wrapS = 1000; this.wrapT = 1000;
    this.repeat = { x: 1, y: 1, set: function (a, b) { this.x = a; this.y = b; } };
  }
  function CanvasTexture(c) { Tex.call(this, c); }
  CanvasTexture.prototype = Object.create(Tex.prototype);
  function Raycaster() { this.ray = { intersectPlane: function () { return null; } }; }
  Raycaster.prototype.setFromCamera = function () {};
  Raycaster.prototype.intersectObjects = function () { return []; };
  function Plane(normal, constant) { this.normal = normal; this.constant = constant; }

  function Material(p) {
    p = p || {};
    this.color = new Color(p.color === undefined ? 0xffffff : p.color);
    this.emissive = new Color(p.emissive === undefined ? 0x000000 : p.emissive);
    this.emissiveIntensity = p.emissiveIntensity === undefined ? 1 : p.emissiveIntensity;
    this.map = p.map || null;
    this.transparent = !!p.transparent;
    this.opacity = p.opacity === undefined ? 1 : p.opacity;
    this.visible = p.visible === undefined ? true : p.visible;
    this.side = p.side; this.blending = p.blending;
    this.depthWrite = p.depthWrite === undefined ? true : p.depthWrite;
    this.depthTest = p.depthTest === undefined ? true : p.depthTest;
    this.normalMap = p.normalMap || null; this.roughnessMap = p.roughnessMap || null;
    this.normalScale = p.normalScale || new V2(1, 1);
    this.uniforms = p.uniforms || {};
    this.vertexShader = p.vertexShader || ''; this.fragmentShader = p.fragmentShader || '';
  }
  Material.prototype.dispose = function () {};
  function mkMat() { function M(p) { Material.call(this, p); } M.prototype = Object.create(Material.prototype); return M; }
  var MeshBasicMaterial = mkMat(), MeshLambertMaterial = mkMat(), MeshStandardMaterial = mkMat(), ShaderMaterial = mkMat(), PointsMaterial = mkMat();

  return {
    Vector3: V3, Vector2: V2, Color: Color, Scene: Scene, Group: Group, Mesh: Mesh, Points: Points,
    PerspectiveCamera: PerspectiveCamera, DirectionalLight: DirectionalLight, PointLight: PointLight, HemisphereLight: HemisphereLight,
    Fog: Fog, BufferAttribute: Attr, BufferGeometry: anyGeo('BufferGeometry'), BoxGeometry: BoxGeometry,
    CylinderGeometry: anyGeo('CylinderGeometry'), PlaneGeometry: anyGeo('PlaneGeometry'), SphereGeometry: anyGeo('SphereGeometry'),
    TorusGeometry: anyGeo('TorusGeometry'), CircleGeometry: anyGeo('CircleGeometry'), IcosahedronGeometry: anyGeo('IcosahedronGeometry'),
    MeshBasicMaterial: MeshBasicMaterial, MeshLambertMaterial: MeshLambertMaterial, MeshStandardMaterial: MeshStandardMaterial,
    ShaderMaterial: ShaderMaterial, PointsMaterial: PointsMaterial, CanvasTexture: CanvasTexture,
    Raycaster: Raycaster, Plane: Plane,
    sRGBEncoding: 3001, RepeatWrapping: 1000, AdditiveBlending: 2, NormalBlending: 1, PCFSoftShadowMap: 2, PCFShadowMap: 1,
    REVISION: '149-lite'
  };
}
const _THREE_ORIG = window.THREE;
const THREE_IS_SHIM = !_THREE_ORIG;
const T = _THREE_ORIG || makeThreeLite();
try { if (!window.THREE) window.THREE = T; } catch (e) {}

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
const rndInt = (a, b) => Math.floor(rnd(a, b + 0.999));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const fmtWon = (n) => '₩' + Math.round(n).toLocaleString('en-US');
const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
const DEG = Math.PI / 180;

/* ---------------------------------------------------------
   저장 (localStorage — 키 분리, 로드 시 덮어쓰지 않음)
   --------------------------------------------------------- */
const store = {
  getNum(k, d) {
    try {
      const v = localStorage.getItem(k);
      if (v === null || v === '') return d;
      const n = Number(v);
      return isFinite(n) ? n : d;
    } catch (e) { return d; }
  },
  getStr(k, d) {
    try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; }
  },
  set(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) { /* 저장 불가 환경 무시 */ }
    // v5.6: 로그인 상태라면 진행도 변화를 감지해 클라우드 자동 저장을 예약(디바운스)
    try { if (typeof onProgressChanged === 'function') onProgressChanged(k); } catch (e) {}
  }
};
const K = {
  BEST_PAY: 'pcbang_best_pay',
  BEST_DAY: 'pcbang_best_day',
  TOTAL_PAY: 'pcbang_total_pay',
  MUTE: 'pcbang_mute',
  DAY: 'pcbang_day',
  WALLET: 'pcbang_wallet',        // v5: 누적 보유 자금(지갑)
  STAFF: 'pcbang_staff',          // v5: 고용한 직원 목록(쉼표 구분, 영구)
  BANNER: 'pcbang_banner',        // v5: 홍보 배너 업그레이드(0/1)
  JOY: 'pcbang_joy_enabled',      // v5.1: 조이스틱 ON/OFF 선택 (기본 ON = '1')
  UNLOCK: 'pcbang_unlock',        // v5.5: 확장 해금한 좌석 구역(예: 'A,B,C')
  MODE: 'pcbang_mode',            // v5.6: 선택한 게임 모드 ('night' | 'fullday' | 'endless' | 'kidmode')
  BOOSTER: 'pcbang_booster',      // v6.0: ⚡ 부스터 보유 수량 (소모품)
  CHUNGSHIM: 'pcbang_chungshim',  // v6.0: 🧪 멘탈 청심환 보유 수량 (최대 3)
  SPRAY: 'pcbang_spray',          // v6.0: 🧴 빌런 퇴치제 보유 수량
  PCUP: 'pcbang_pcupgrade'        // v6.0: 🖥️ 컴퓨터 업그레이드 영구 레벨 (0~5)
};
/* v6.0: 2027년 공식 최저시급 10,700원 · 컴퓨터 업그레이드 단계별 비용 */
const MIN_WAGE_2027 = 10700;
const PC_UPGRADE_MAX = 5;
const PC_UPGRADE_PRICES = [40000, 60000, 80000, 110000, 150000];  // Lv.1 ~ Lv.5

/* ---------------------------------------------------------
   사운드 — Web Audio 합성 (존재 여부 체크 + 첫 탭 언락)
   --------------------------------------------------------- */
const Sound = (function () {
  let ctx = null, master = null, noiseBuf = null, broken = false;
  let muted = false;
  try { muted = store.getStr(K.MUTE, '0') === '1'; } catch (e) { muted = false; }
  const MASTER_VOL = 0.42;

  function ensure() {
    if (broken) return null;
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { broken = true; return null; }
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : MASTER_VOL;
      master.connect(ctx.destination);
      const sr = ctx.sampleRate || 44100;
      const len = Math.max(1, Math.floor(sr * 0.5));
      noiseBuf = ctx.createBuffer(1, len, sr);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; master = null; noiseBuf = null; broken = true; }
    return ctx;
  }
  function unlock() {
    try {
      const c = ensure();
      if (c && c.state === 'suspended' && typeof c.resume === 'function') {
        const pr = c.resume();
        if (pr && typeof pr.catch === 'function') pr.catch(function () {});
      }
    } catch (e) {}
  }
  function setMuted(m) {
    muted = !!m;
    try { if (master) master.gain.value = muted ? 0 : MASTER_VOL; } catch (e) {}
    try { store.set(K.MUTE, muted ? '1' : '0'); } catch (e) {}
    return muted;
  }
  function isMuted() { return muted; }

  function tone(freq, dur, opts) {
    try {
      const c = ensure(); if (!c || muted) return;
      opts = opts || {};
      const t0 = (c.currentTime || 0) + (opts.delay || 0);
      const o = c.createOscillator(), g = c.createGain();
      o.type = opts.type || 'sine';
      o.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (opts.to) o.frequency.exponentialRampToValueAtTime(Math.max(20, opts.to), t0 + dur);
      const vol = opts.vol || 0.22;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(0.05, dur));
      o.connect(g); g.connect(master);
      o.start(t0); o.stop(t0 + dur + 0.04);
    } catch (e) {}
  }
  function noise(dur, opts) {
    try {
      const c = ensure(); if (!c || muted || !noiseBuf) return;
      opts = opts || {};
      const t0 = (c.currentTime || 0) + (opts.delay || 0);
      const src = c.createBufferSource(); src.buffer = noiseBuf;
      const f = c.createBiquadFilter(); f.type = opts.ftype || 'lowpass';
      f.frequency.setValueAtTime(opts.freq || 900, t0);
      if (opts.toFreq) f.frequency.exponentialRampToValueAtTime(opts.toFreq, t0 + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(opts.vol || 0.3, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(t0); src.stop(t0 + dur + 0.02);
    } catch (e) {}
  }

  const api = {
    unlock: unlock, setMuted: setMuted, isMuted: isMuted,
    tap: function () { tone(620, 0.06, { type: 'triangle', vol: 0.12, to: 780 }); },
    ui: function () { tone(440, 0.05, { type: 'square', vol: 0.06, to: 560 }); },
    step: function () { tone(140, 0.05, { type: 'sine', vol: 0.045, to: 90 }); },
    bell: function () {
      tone(988, 0.16, { type: 'sine', vol: 0.24 }); tone(1319, 0.26, { type: 'sine', vol: 0.24, delay: 0.11 });
    },
    doorBell: function () {
      tone(784, 0.16, { type: 'sine', vol: 0.2 }); tone(1047, 0.3, { type: 'sine', vol: 0.2, delay: 0.12 });
    },
    cookBlip: function () { tone(rnd(240, 360), 0.07, { type: 'sine', vol: 0.07, to: rnd(420, 600) }); },
    ready: function () { tone(1175, 0.1, { type: 'triangle', vol: 0.2 }); tone(1568, 0.18, { type: 'triangle', vol: 0.2, delay: 0.08 }); },
    slam: function () {
      noise(0.28, { vol: 0.55, freq: 500, toFreq: 120, ftype: 'lowpass' });
      tone(110, 0.3, { type: 'sine', vol: 0.5, to: 42 });
    },
    stamp: function () {
      noise(0.09, { vol: 0.42, freq: 1700, ftype: 'bandpass' });
      tone(160, 0.14, { type: 'sine', vol: 0.32, to: 70 });
    },
    clean: function () { [880, 1175, 1568, 2093].forEach(function (f, i) { tone(f, 0.09, { type: 'triangle', vol: 0.14, delay: i * 0.045 }); }); },
    calmTick: function () { tone(520, 0.07, { type: 'triangle', vol: 0.16, to: 700 }); },
    calmDone: function () { [660, 880, 1320].forEach(function (f, i) { tone(f, 0.16, { type: 'sine', vol: 0.2, delay: i * 0.07 }); }); },
    coin: function () { tone(1319, 0.08, { type: 'square', vol: 0.1 }); tone(1760, 0.16, { type: 'square', vol: 0.1, delay: 0.07 }); },
    fail: function () { tone(300, 0.22, { type: 'sawtooth', vol: 0.16, to: 120 }); tone(190, 0.3, { type: 'sawtooth', vol: 0.14, to: 70, delay: 0.16 }); },
    fanfare: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.22, { type: 'triangle', vol: 0.2, delay: i * 0.09 }); }); },
    horn: function () { tone(220, 0.35, { type: 'sawtooth', vol: 0.22 }); tone(277, 0.35, { type: 'sawtooth', vol: 0.18 }); },
    // ---- v2 조리 미니게임 효과음 ----
    plop: function () { tone(175, 0.12, { type: 'sine', vol: 0.26, to: 80 }); noise(0.1, { vol: 0.18, freq: 800, ftype: 'lowpass' }); },
    sizzle: function () { noise(0.22, { vol: 0.12, freq: 2800, ftype: 'highpass' }); },
    pour: function () { noise(0.22, { vol: 0.16, freq: 700, toFreq: 1500, ftype: 'bandpass' }); },
    bubble: function () { tone(rnd(300, 480), 0.06, { type: 'sine', vol: 0.07, to: rnd(520, 760) }); },
    fireOff: function () { noise(0.3, { vol: 0.3, freq: 1200, toFreq: 300, ftype: 'lowpass' }); tone(220, 0.18, { type: 'triangle', vol: 0.14, to: 120 }); },
    drain: function () { noise(0.36, { vol: 0.22, freq: 500, toFreq: 1400, ftype: 'bandpass' }); },
    ding: function () { tone(1568, 0.22, { type: 'triangle', vol: 0.22 }); tone(2093, 0.34, { type: 'triangle', vol: 0.2, delay: 0.08 }); },
    perfect: function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, 0.16, { type: 'triangle', vol: 0.2, delay: i * 0.06 }); }); },
    buzz: function () { tone(150, 0.16, { type: 'square', vol: 0.12 }); tone(120, 0.2, { type: 'square', vol: 0.1, delay: 0.1 }); },
    // ---- v4 조리/야간 효과음 ----
    canCrack: function () { noise(0.06, { vol: 0.4, freq: 2600, ftype: 'highpass' }); tone(940, 0.05, { type: 'square', vol: 0.14, to: 1500 }); tone(1850, 0.13, { type: 'triangle', vol: 0.12, delay: 0.045 }); },
    ice: function () { tone(2100, 0.05, { type: 'triangle', vol: 0.15 }); tone(2900, 0.05, { type: 'triangle', vol: 0.1, delay: 0.05 }); noise(0.07, { vol: 0.13, freq: 3400, ftype: 'highpass' }); },
    stir: function () { noise(0.15, { vol: 0.16, freq: 1900, ftype: 'bandpass' }); tone(rnd(140, 200), 0.06, { type: 'sine', vol: 0.08, to: 90 }); },
    curfew: function () { [392, 523, 659, 523, 659, 784].forEach(function (f, i) { tone(f, 0.26, { type: 'sine', vol: 0.2, delay: i * 0.17 }); tone(f * 2, 0.2, { type: 'triangle', vol: 0.08, delay: i * 0.17 }); }); noise(0.7, { vol: 0.05, freq: 700, ftype: 'bandpass' }); },
    alarm: function () { [880, 660, 880, 660].forEach(function (f, i) { tone(f, 0.12, { type: 'sawtooth', vol: 0.12, delay: i * 0.13 }); }); },
    // ---- v5: 카운터 POS 주문 '띵동!' · 민원 알림 · 고용/해결 ---- 
    posDing: function () { tone(1175, 0.13, { type: 'sine', vol: 0.26 }); tone(1568, 0.24, { type: 'sine', vol: 0.24, delay: 0.12 }); tone(2349, 0.12, { type: 'triangle', vol: 0.09, delay: 0.12 }); },
    complaint: function () { tone(1046, 0.07, { type: 'square', vol: 0.12 }); tone(784, 0.09, { type: 'square', vol: 0.12, delay: 0.08 }); tone(1046, 0.14, { type: 'square', vol: 0.13, delay: 0.18 }); },
    resolve: function () { [784, 1047, 1319, 1568].forEach(function (f, i) { tone(f, 0.12, { type: 'triangle', vol: 0.18, delay: i * 0.055 }); }); },
    hire: function () { [659, 784, 988, 1319].forEach(function (f, i) { tone(f, 0.18, { type: 'triangle', vol: 0.2, delay: i * 0.08 }); }); },
    // ---- v5.6: 타임존 전환 효과음 ----
    zone: function (toneName) {
      if (toneName === 'morning') { [523, 659, 784].forEach(function (f, i) { tone(f, 0.2, { type: 'sine', vol: 0.15, delay: i * 0.09 }); }); }
      else if (toneName === 'kid') { [988, 1175, 988, 1319].forEach(function (f, i) { tone(f, 0.09, { type: 'triangle', vol: 0.13, delay: i * 0.06 }); }); }
      else if (toneName === 'adult') { [440, 330, 440, 262].forEach(function (f, i) { tone(f, 0.17, { type: 'sawtooth', vol: 0.14, delay: i * 0.12 }); }); }
      else { [659, 880].forEach(function (f, i) { tone(f, 0.12, { type: 'triangle', vol: 0.12, delay: i * 0.08 }); }); }
    }
  };
  // 어떤 오디오 예외도 게임 흐름을 막지 못하게 모든 메서드를 안전 래핑
  Object.keys(api).forEach(function (k) {
    if (typeof api[k] !== 'function') return;
    const fn = api[k];
    api[k] = function () { try { return fn.apply(api, arguments); } catch (e) { return undefined; } };
  });
  return api;
})();

/* ---------------------------------------------------------
   v5: 직원 고용 상점 (비싸게!) · 보유 자금 지갑 · 카운터 POS 민원
   --------------------------------------------------------- */
const SHOP = [
  // v6.0.3: 직원 일급(매일 차감) 시스템 제거 — 이제 직원은 채용비 1회만 내면 평생 근무!
  //  - 서빙·청소 알바: 채용 ₩1,200,000
  //  - 주방 조리 알바: 채용 ₩1,800,000
  //  - 야간 매니저:   채용 ₩2,500,000
  { id: 'cleaner', role: 'cleaner', tag: '청소알바', name: '서빙·청소 알바', icon: '🧹', price: 1200000,
    desc: '빈자리 컵·쓰레기 자동 청소 + 💨 먼지 뭉치 자동 정리 + 완성된 음식 자동 배달 + 민원 일부 보조! 자동 보조 (알바생이라 살짝 느림!) · 채용비는 1회만 지불하는 일회성 비용 · 채용 후 평생 근무!',
    shirt: '#1f8f5f', pants: '#20304a', apron: 0x17a86b, tagColor: '#3dffa2' },
  { id: 'cook', role: 'cook', tag: '조리알바', name: '주방 조리 알바', icon: '🧑‍🍳', price: 1800000,
    desc: '카운터 주문표의 라면·음료를 한 접시당 정확히 5초 만에 자동 조리해 트레이에 올려요! 자동 보조 (알바생이라 살짝 느림!) · 채용비는 1회만 지불하는 일회성 비용 · 채용 후 평생 근무!',
    shirt: '#b3541e', pants: '#2a2a3a', apron: 0xe07b28, tagColor: '#ffb347' },
  { id: 'manager', role: 'manager', tag: '야간매니저', name: '야간 매니저', icon: '🪪', price: 2500000,
    desc: '22:00 이후 야간 신분증 검사 자동 처리(정확도 높음!) + 민원 일부 보조! 자동 보조 (알바생이라 살짝 느림!) · 채용비는 1회만 지불하는 일회성 비용 · 채용 후 평생 근무!',
    shirt: '#3a2f6e', pants: '#1c1f2e', apron: 0x7a4bd6, tagColor: '#c9b3ff' },
  // v6.0.2 (#15887): 신규 직원 3명
  { id: 'security', role: 'security', tag: '보안알바', name: '보안·질서 알바', icon: '🛡️', price: 2000000,
    desc: '활성 진상 빌런·흡연실 빌런을 주기적으로 자동 진압! 자동 보조 (알바생이라 살짝 느림!) · 채용비는 1회만 지불하는 일회성 비용 · 채용 후 평생 근무!',
    shirt: '#1f3d7a', pants: '#161a28', apron: 0x2f5fb8, tagColor: '#8fc7ff' },
  { id: 'tech', role: 'tech', tag: '수리기사', name: 'PC 수리기사', icon: '🛠️', price: 1600000,
    desc: 'PC 렉·장비 고장 민원을 주기적으로 자동 수리! 자동 보조 (알바생이라 살짝 느림!) · 채용비는 1회만 지불하는 일회성 비용 · 채용 후 평생 근무!',
    shirt: '#4a5a6e', pants: '#1c2430', apron: 0x6f8fb0, tagColor: '#ffd166' },
  { id: 'cashier', role: 'cashier', tag: '캐셔', name: '카운터 캐셔', icon: '💳', price: 1400000,
    desc: '과자·음료 주문을 빠르게 자동 서빙하고 키오스크·카운터 민원을 보조! 자동 보조 (알바생이라 살짝 느림!) · 채용비는 1회만 지불하는 일회성 비용 · 채용 후 평생 근무!',
    shirt: '#8a2e5c', pants: '#241a2e', apron: 0xc94a8a, tagColor: '#ff9ac4' },
  { id: 'banner', role: 'upgrade', tag: '홍보배너', name: '홍보 배너 · PC 이용료 ↑', icon: '📣', price: 90000,
    desc: '매장 홍보 배너 설치 — PC 이용료 수익 +33% (1시간 ₩1,500 → ₩2,000/h). 한 번 구매로 영구 적용!',
    shirt: '#2e4a8f', pants: '#1c1f2e', apron: 0x2e4a8f, tagColor: '#35e7ff' }
];
// v6.0.3: 직원 일급 시스템 제거 — 일급 안내 문구 삭제. 내 기본 시급(2027 최저시급 10,700원) 안내만 유지.
const MIN_WAGE_NOTE = '2027 최저시급 10,700원 기준';
const SHOP_BY_ID = {};
SHOP.forEach(function (d) { SHOP_BY_ID[d.id] = d; });

// v5: 손님 민원 5종 (한국 PC방 감성) — 카운터 POS로 접수 → 달려가서 해결!
const COMPLAINTS = [
  { id: 'noise', icon: '🔊', label: '옆자리 시끄러워요!', solve: '가서 조용히 해달라고 주의 주기', tip: 900 },
  { id: 'lag', icon: '🖥️', label: '컴퓨터 렉 걸려요! 재부팅 좀!', solve: 'PC 재부팅 조치', tip: 1000 },
  { id: 'gear', icon: '🖱️', label: '마우스·키보드 이상해요!', solve: '장비 교체', tip: 1100 },
  { id: 'air', icon: '❄️', label: '에어컨 좀 맞춰 주세요!', solve: '에어컨 온도 조절', tip: 700 },
  { id: 'etc', icon: '🧻', label: function () { return pick(['화장실 휴지 없어요!', '영수증이 안 나와요!', '요금 충전이 안 됐어요!']); }, solve: '비품·충전 오류 조치', tip: 600 }
];

// v5: 누적 보유 자금(지갑) — 정산 시 적립, 상점에서 차감, localStorage 영구 저장
const Wallet = {
  get: function () { return Math.max(0, Math.round(store.getNum(K.WALLET, 0))); },
  set: function (v) { v = Math.max(0, Math.round(v)); store.set(K.WALLET, v); return v; },
  add: function (v) { return this.set(this.get() + v); },
  spend: function (v) { const cur = this.get(); if (cur < v) return false; this.set(cur - v); return true; }
};
/* v6.0: 소모품 보유 수량 · 🖥️ 컴퓨터 업그레이드(Lv.0~5 영구 저장) */
const Items = {
  get: function (key) { return Math.max(0, Math.round(store.getNum(key, 0))); },
  set: function (key, v) { v = Math.max(0, Math.round(v)); store.set(key, v); return v; },
  add: function (key, n) { return this.set(key, this.get(key) + n); },
  spend: function (key, n) { var c = this.get(key); if (c < (n || 1)) return false; this.set(key, c - (n || 1)); return true; }
};
const PcUpgrade = {
  level: function () { return clamp(Math.round(store.getNum(K.PCUP, 0)), 0, PC_UPGRADE_MAX); },
  nextPrice: function () { var lv = this.level(); return lv >= PC_UPGRADE_MAX ? 0 : PC_UPGRADE_PRICES[lv]; },
  lagFactor: function () { var lv = this.level(); return lv <= 0 ? 1 : Math.max(0.12, 1 - lv * 0.18); }
};
const SHOP_ITEMS = [
  { id: 'booster', icon: '⚡', name: '부스터', price: 15000, kind: 'consumable', key: K.BOOSTER, max: 5,
    desc: '사용 후 60초간 이동속도 +35% · 조리 속도 UP · 네온 트레일! (플레이 중 왼쪽 아이템 바에서 사용)' },
  { id: 'chungshim', icon: '🧪', name: '멘탈 청심환', price: 18000, kind: 'consumable', key: K.CHUNGSHIM, max: 3,
    desc: '사용 즉시 멘탈 하트 ❤️ +1 회복! (최대 3개까지 보유 · 플레이 중 아이템 바로 사용)' },
  { id: 'spray', icon: '🧴', name: '빌런 퇴치제', price: 22000, kind: 'consumable', key: K.SPRAY, max: 3,
    desc: '사용 즉시 현재 활성 진상 빌런 1명을 강제 진압·퇴치! (빌런이 있을 때만 소모)' },
  { id: 'pcup', icon: '🖥️', name: '컴퓨터 업그레이드', price: 40000, kind: 'upgrade',
    desc: '영구 Lv.1~5 업그레이드 — 단계마다 PC 렉·장비 고장 민원 발생 확률 대폭 감소! (localStorage 영구 저장)' }
];
const SHOP_ITEM_BY_ID = {};
SHOP_ITEMS.forEach(function (d) { SHOP_ITEM_BY_ID[d.id] = d; });

function loadHired() {
  const out = {};
  const raw = store.getStr(K.STAFF, '');
  if (raw) raw.split(',').forEach(function (x) { if (x.trim()) out[x.trim()] = true; });
  if (store.getStr(K.BANNER, '0') === '1') out.banner = true;
  return out;
}
function saveHired(h) {
  const ids = SHOP.filter(function (d) { return d.role !== 'upgrade' && h[d.id]; }).map(function (d) { return d.id; });
  store.set(K.STAFF, ids.join(','));
  store.set(K.BANNER, h.banner ? '1' : '0');
}

/* ---------------------------------------------------------
   v5.5: 🪑 좌석(구역) 단계 확장·해금 — 기본 A열(1~5번)만 오픈!
   - 24석 손도면 배치·충돌(COLLIDERS)은 그대로, 잠긴 구역은 어둡게 꺼진 톤 + 바닥 라벨
   - 상점 '🪑 좌석 확장' 탭에서 B열(₩25,000) · C열(₩65,000) · D열(₩120,000) 해금 (localStorage 영구 저장)
   --------------------------------------------------------- */
const SEAT_GROUPS = [
  { id: 'A', name: 'A열', label: 'A열 · 기본 오픈', from: 1, to: 5, price: 0, ico: '🅰️',
    desc: '1~5번 좌석 (5석) — 1일차부터 기본으로 열려 있어요!' },
  { id: 'B', name: 'B열', label: 'B열 확장', from: 6, to: 10, price: 25000, ico: '🅱️',
    desc: '+5석 (6~10번) — 왼쪽 존 앞줄까지 활짝 오픈! 네온 조명이 켜져요.' },
  { id: 'C', name: 'C열', label: 'C열 확장', from: 11, to: 17, price: 65000, ico: '🅲',
    desc: '+7석 (11~17번) — 오른쪽 존 절반 오픈! 손님이 더 많이 들어와요.' },
  { id: 'D', name: 'D열', label: 'D열 확장', from: 18, to: 24, price: 120000, ico: '🅳',
    desc: '+7석 (18~24번) — 전 좌석 24석 풀 오픈! 만석 PC방 완성!' }
];
const SEAT_GROUP_BY_ID = {};
SEAT_GROUPS.forEach(function (g) { SEAT_GROUP_BY_ID[g.id] = g; });
function seatGroupOf(seatId) {
  for (let i = 0; i < SEAT_GROUPS.length; i++) { const g = SEAT_GROUPS[i]; if (seatId >= g.from && seatId <= g.to) return g; }
  return SEAT_GROUPS[0];
}
const Unlock = {
  state: { A: true, B: false, C: false, D: false },
  load: function () {
    const raw = store.getStr(K.UNLOCK, '');
    const s = { A: true, B: false, C: false, D: false };
    if (raw) raw.split(',').forEach(function (x) { x = x.trim().toUpperCase(); if (s.hasOwnProperty(x)) s[x] = true; });
    s.A = true;
    this.state = s;
    return s;
  },
  save: function () {
    const st = this.state;
    const ids = ['A', 'B', 'C', 'D'].filter(function (k) { return !!st[k]; });
    store.set(K.UNLOCK, ids.join(','));
  },
  isOpenGroup: function (gid) { return !!this.state[String(gid).toUpperCase()]; },
  isOpen: function (seatId) { return !!this.state[seatGroupOf(seatId).id]; },
  reset: function () { this.state = { A: true, B: false, C: false, D: false }; store.set(K.UNLOCK, 'A'); },
  sig: function () { const st = this.state; return 'AB' + (st.B ? '1' : '0') + 'C' + (st.C ? '1' : '0') + 'D' + (st.D ? '1' : '0'); },
  count: function () { let n = 0; for (let id = 1; id <= 24; id++) if (this.isOpen(id)) n++; return n; }
};
Unlock.load();

/* ---------------------------------------------------------
   게임 데이터 (메뉴, 손님 외형/신분증) — v2 '이마을' R6 감성
   --------------------------------------------------------- */
// v4 메뉴 12종: 국물라면 / 볶음라면 / 사이드·덮밥 / 음료
// cat: soup(국물라면) · stir(볶음라면) · side(사이드/덮밥) · drink(음료)
const MENU = [
  // ---- 국물 라면 ----
  { id: 'shin', cat: 'soup', name: '신라면', icon: '🍜', price: 3500, tip: 1300, color: 0xffc94a, accent: '#ffd23f', topping: '파/계란', topIcon: '🥚' },
  { id: 'kimchi', cat: 'soup', name: '김치라면', icon: '🥬', price: 3500, tip: 1300, color: 0xe8553a, accent: '#ff7b5c', topping: '김치', topIcon: '🥬' },
  { id: 'cheese', cat: 'soup', name: '치즈라면', icon: '🧀', price: 4000, tip: 1500, color: 0xffd84a, accent: '#ffe66b', topping: '치즈', topIcon: '🧀' },
  // ---- 볶음 라면 ----
  { id: 'jjap', cat: 'stir', name: '짜파게티', icon: '🍝', price: 4000, tip: 1500, color: 0x4a3018, accent: '#b48a52', topping: '액상스프', topIcon: '🥫' },
  { id: 'buldak', cat: 'stir', name: '불닭볶음면', icon: '🌶️', price: 4000, tip: 1500, color: 0xb3261a, accent: '#ff5a3c', topping: '액상스프', topIcon: '🥫' },
  // ---- 사이드 / 덮밥 ----
  { id: 'chicken', cat: 'side', mini: 'chicken', name: '치킨마요', icon: '🍗', price: 5000, tip: 1800, color: 0xffb347, accent: '#ffb347', topping: '마요+데리야끼', topIcon: '🥫' },
  { id: 'sotteok', cat: 'side', mini: 'sotteok', name: '소떡소떡', icon: '🌭', price: 3000, tip: 1100, color: 0xd94a2a, accent: '#ff7a3c', topping: '양념 소스', topIcon: '🌶️' },
  // ---- 음료 ----
  { id: 'cola', cat: 'drink', name: '콜라', icon: '🥤', price: 2000, tip: 700, color: 0xd93a3a, accent: '#ff5a5a', liquid: '#4a1a0a' },
  { id: 'cider', cat: 'drink', name: '사이다', icon: '🍋', price: 2000, tip: 700, color: 0x9be86b, accent: '#9be86b', liquid: '#cfd98a' },
  { id: 'icetea', cat: 'drink', name: '아이스티', icon: '🧋', price: 2500, tip: 900, color: 0xc9803a, accent: '#e0a05a', liquid: '#a8501a' },
  { id: 'ame', cat: 'drink', name: '아이스 아메리카노', icon: '☕', price: 3000, tip: 1100, color: 0x5a3018, accent: '#a9784e', liquid: '#2e1608' },
  { id: 'hotsix', cat: 'drink', can: true, name: '핫식스', icon: '⚡', price: 2500, tip: 900, color: 0x2a9a3a, accent: '#5ce86b', liquid: '#c9e05a' },
  // ---- v6.0: 🍳 조리 음식 3종 (볶기 · 튀기기 · 찜 미니게임!) ----
  { id: 'friedrice', cat: 'cook', mini: 'friedrice', name: '계란 볶음밥', icon: '🍳', price: 4500, tip: 1500, color: 0xf2c14a, accent: '#ffd86b', topping: '계란', topIcon: '🥚',
    prepLabel: '🍚 밥+계란 넣기', fryLabel: '🔥 볶아주세요!', finishLabel: '🥫 간장 넣고 마무리', zoneName: '불맛 존', zLeft: '덜 볶음', zRight: '탐', goldLabel: '불맛 볶음밥!', stuff: ['🥢', '🍚🥚', '🍚🥚🔥', '🍳'] },
  { id: 'fchicken', cat: 'cook', mini: 'fchicken', name: '냉동치킨', icon: '🍗', price: 5000, tip: 1700, color: 0xd9902a, accent: '#ffb347', topping: '후라이드', topIcon: '🍗',
    prepLabel: '🍗 냉동 치킨 투하!', fryLabel: '🔥 튀겨주세요!', finishLabel: '🧂 기름 빼고 소금 솔솔', zoneName: '바삭 존', zLeft: '덜 튀김', zRight: '탐', goldLabel: '바삭 치킨!', stuff: ['🥢', '🍗❄️', '🍗🔥', '🍗'] },
  { id: 'mandoo', cat: 'cook', mini: 'mandoo', name: '냉동 만두', icon: '🥟', price: 3500, tip: 1200, color: 0xe8c27a, accent: '#ffe0a0', topping: '찐만두', topIcon: '🥟',
    prepLabel: '🥟 냉동 만두 올리기!', fryLabel: '♨️ 찜기 타이밍!', finishLabel: '🥢 불 끄고 꺼내기', zoneName: '촉촉 존', zLeft: '설익음', zRight: '퍼짐', goldLabel: '촉촉 만두!', stuff: ['🥢', '🥟', '🥟♨️', '🥟'] },
  // ---- v6.0: 🍿 과자 패러디 7종 (빠른 꺼내기 → 바코드 → 포장 건네기!) ----
  { id: 'saewook', cat: 'snack', name: '새우꽝', icon: '🦐', price: 1500, tip: 500, color: 0xff8a5c, accent: '#ffb08f' },
  { id: 'pokerchip', cat: 'snack', name: '포커칩', icon: '🃏', price: 1700, tip: 600, color: 0x3a6fd8, accent: '#7fb0ff' },
  { id: 'oyuts', cat: 'snack', name: '오육쯔', icon: '🍘', price: 1800, tip: 600, color: 0xc98a2a, accent: '#ffc95c' },
  { id: 'mijju', cat: 'snack', name: '미쭈', icon: '🧃', price: 1500, tip: 500, color: 0xff5a9a, accent: '#ff9ac4' },
  { id: 'gamjazang', cat: 'snack', name: '감자꽝', icon: '🥔', price: 1600, tip: 500, color: 0xe0b040, accent: '#ffe14d' },
  { id: 'onestick', cat: 'snack', name: '원스틱', icon: '🥖', price: 1500, tip: 500, color: 0xb8763a, accent: '#e0a56b' },
  { id: 'pringles', cat: 'snack', name: '프링긁스', icon: '🍟', price: 1800, tip: 600, color: 0xd83a3a, accent: '#ff7b7b' }
];
const MENU_BY_ID = {};
MENU.forEach(function (m) { MENU_BY_ID[m.id] = m; });
// v5.6: 한 판 5분 — 근무 시간 18:00 ~ 23:00 (게임 5시간 = 현실 300초) · 22:00 야간 단속 · 현실 1분(60초) = 게임 1시간
//   18:00~21:59 = 240초(4분) 자유입장 · 22:00 정각 야간 단속 방송+신분증 검사 · 22:00~22:59 = 60초(1분) 야간 단속 · 23:00 정산
const TIME_SCALE = { secPerGameMin: 1, secPerGameHour: 60, startMin: 18 * 60, endMin: 23 * 60, nightMin: 22 * 60, pcRatePerHour: 1500 };   // v6.0.5: PC방 이용 요금 1시간 = ₩1,500 (배너 +33% = ₩2,000/h)

/* ---------------------------------------------------------
   v5.6: 홈 화면 게임 모드 3종
   - night   🌙 야간 알바(5분)  : 18:00~23:00 (5 game시간 = 300초, 1분=1시간) · 22:00 야간 단속 · 🥷 몰래 잼민이
   - fullday ☀️ 종일 알바(15분) : 07:00~24:00 (17 game시간 = 900초) · 4단계 타임존(아침→잼민이→평범→성인 민폐)
   - endless ♾️ 무한 모드       : 종일 알바 4타임을 멘탈(❤️3)이 0이 될 때까지 Day 1→2→3… 무한 반복 · 24:00마다 일일 정산(버틴 일수 +1)
   --------------------------------------------------------- */
const GAME_MODES = {
  night: {
    id: 'night', icon: '🌙', name: '야간 알바', chip: '야간', badge: '5분',
    startMin: 18 * 60, endMin: 23 * 60, nightMin: 22 * 60, shiftLen: 300,
    scaleLabel: '1분=1시간',
    title: '18:00~23:00 · 야간 단속 · 🥷 몰래 잼민이',
    desc: '18:00~21:59 자유입장 → 22:00 신분증 컷 → 23:00 정산 (한 판 5분)'
  },
  fullday: {
    id: 'fullday', icon: '☀️', name: '종일 알바', chip: '종일', badge: '15분',
    startMin: 7 * 60, endMin: 24 * 60, nightMin: 22 * 60, shiftLen: 900,
    scaleLabel: '한 판 15분=게임 17시간',
    title: '07:00~24:00 · 🌅아침 → 🏃잼민이 → 🖥️평범 → 🚨성인 민폐',
    desc: '🌅07~12 아침 · 🏃13~16 잼민이 · 🖥️16~21 평범 · 🚨21~24 성인 민폐 (한 판 15분)'
  },
  endless: {
    id: 'endless', icon: '♾️', name: '무한 모드', chip: '무한', badge: '15분×∞',
    startMin: 7 * 60, endMin: 24 * 60, nightMin: 22 * 60, shiftLen: 900,
    scaleLabel: '한 판 15분=게임 17시간',
    title: '종일 알바 4타임이 멘탈 0까지 Day 1→2→3… 무한 반복!',
    desc: '❤️3(멘탈 유지)으로 종일 4타임 반복 · 24:00마다 일일 정산 + 🌙 버틴 일수 +1 · 멘탈 0이면 최종 정산!'
  },
  // v6.0.1: 🧒 잼민이 모드(5분) — 13:00~18:00 하교 러시! 손님 100% 작은 체형 잼민이 · 빌런 100% 잼민이 패밀리 6종
  kidmode: {
    id: 'kidmode', icon: '🧒', name: '잼민이 모드', chip: '잼민이', badge: '5분',
    startMin: 13 * 60, endMin: 18 * 60, nightMin: 24 * 60, shiftLen: 300,
    scaleLabel: '1분=1시간 · 13:00~18:00',
    title: '13:00~18:00 · 하교 러시! 손님 100% 잼민이 · 빌런 잼민이 패밀리 6종 폭주',
    desc: '하교 러시! 손님 100% 작은 잼민이 · 빌런 100% 잼민이 패밀리 6종 · 음료·과자·소떡소떡 주문 폭주 (한 판 5분)'
  }
};
const GAME_MODE_IDS = ['night', 'fullday', 'endless', 'kidmode'];
function modeIdOf(id) { return GAME_MODES[id] ? id : 'night'; }
function selectedModeId() { try { return modeIdOf(store.getStr(K.MODE, 'night')); } catch (e) { return 'night'; } }
function selectedMode() { return GAME_MODES[selectedModeId()]; }
function setSelectedMode(id) { id = modeIdOf(id); store.set(K.MODE, id); return GAME_MODES[id]; }

/* v5.6: 종일/무한 모드 4단계 실시간 타임존 (게임 분 기준)
   07:00~12:00 🌅 아침 타임 / 12:00~13:00 🌤 아침 마무리(점심으로 넘어가는 구간)
   13:00~16:00 🏃 잼민이 타임 / 16:00~21:00 🖥️ 평범 타임 / 21:00~24:00 🚨 성인 민폐 타임 */
// v6.0.1: 🧒 잼민이 모드 전용 타임존 — 13:00~18:00 내내 잼민이 러시!
const KIDMODE_ZONES = [
  { id: 'kidmode', from: 13 * 60, to: 18 * 60 + 1 }
];
const ZONE_SPANS = [
  { id: 'morning', from: 7 * 60, to: 12 * 60 },
  { id: 'morningLate', from: 12 * 60, to: 13 * 60 },
  { id: 'kid', from: 13 * 60, to: 16 * 60 },
  { id: 'normal', from: 16 * 60, to: 21 * 60 },
  { id: 'adult', from: 21 * 60, to: 24 * 60 + 1 }
];
const ZONES = {
  morning: {
    id: 'morning', label: '🌅 아침 타임', tone: 'morning',
    desc: '한산·조용한 아침 — 라면·커피 위주, 진상 적음',
    guestGap: 1.35, angryGap: 1.4, adultW: 0.35, kidW: 0.15, noiseW: 0.4,
    orderW: { soup: 3.2, stir: 0.6, side: 0.5, drink: 2.4, ame: 3.4, hotsix: 1.2 }
  },
  morningLate: {
    id: 'morningLate', label: '🌤 아침 마무리', tone: 'morning',
    desc: '점심으로 넘어가는 구간 — 슬슬 손님이 늘어요',
    guestGap: 1.1, angryGap: 1.2, adultW: 0.7, kidW: 0.8, noiseW: 0.8,
    orderW: { soup: 2.2, stir: 1.0, side: 1.1, drink: 1.8, ame: 1.8, sotteok: 1.6 }
  },
  kid: {
    id: 'kid', label: '🏃 잼민이 타임', tone: 'kid',
    desc: '하교 러시! 잼민이 질주·소음 민원·음료/소떡소떡 주문 폭주',
    guestGap: 0.68, angryGap: 0.66, adultW: 0.25, kidW: 9.0, noiseW: 3.2,   // v6.0 (#15651): 잼민이 타임 — 손님 유입↑ · 잼민이 패밀리 빌런 가중치 대폭↑ (동시 상한 maxAngry 유지)
    orderW: { soup: 0.8, stir: 1.1, side: 2.4, sotteok: 4.6, chicken: 1.4, drink: 2.6, cola: 3.0, cider: 2.6, icetea: 2.4, ame: 0.8, saewook: 3.4, pokerchip: 3.0, oyuts: 2.8, mijju: 2.4 }
  },
  // v6.0.1: 🧒 잼민이 모드 — 13:00~18:00 하교 러시 · 음료·과자·소떡소떡 주문 비중 UP
  kidmode: {
    id: 'kidmode', label: '🧒 잼민이 모드', tone: 'kid',
    desc: '하교 러시! 손님 100% 잼민이 · 잼민이 빌런 6종 · 음료·과자·소떡소떡 주문 폭주',
    guestGap: 0.68, angryGap: 0.66, adultW: 0, kidW: 9.0, noiseW: 3.2,
    orderW: { soup: 0.4, stir: 0.7, cook: 0.4, side: 1.6, sotteok: 5.5, chicken: 1.3, drink: 4.0, cola: 5.0, cider: 4.4, icetea: 4.0, ame: 0.6, hotsix: 1.4, snack: 3.6, saewook: 4.4, pokerchip: 3.8, oyuts: 3.2, mijju: 2.8 }
  },
  normal: {
    id: 'normal', label: '🖥️ 평범 타임', tone: 'normal',
    desc: '균형 잡힌 피크 타임 — 주문·빌런이 고루 나와요',
    guestGap: 1.0, angryGap: 1.0, adultW: 1.0, kidW: 1.0, noiseW: 1.0,
    orderW: {}
  },
  adult: {
    id: 'adult', label: '🚨 성인 민폐 타임', tone: 'adult',
    desc: '성인 진상 5종 폭주 + 22:00 신분증 컷 + 🥷 몰래 잼민이!',
    guestGap: 0.9, angryGap: 0.72, adultW: 2.6, kidW: 0.2, noiseW: 1.2,
    orderW: { soup: 1.3, stir: 1.4, side: 1.1, drink: 1.9, hotsix: 2.6, ame: 1.4 }
  }
};
function zoneAt(timeSec, cfg) {
  cfg = cfg || S.cfg;
  if (!cfg || !cfg.zones) return null;
  const gm = cfg.startMin + timeSec / cfg.secPerGameMin;
  for (let i = 0; i < cfg.zones.length; i++) { const z = cfg.zones[i]; if (gm >= z.from && gm < z.to) return ZONES[z.id] || ZONES.normal; }
  return ZONES.normal;
}
function zoneNow() { return (S.cfg && S.cfg.zones) ? (zoneAt(S.time) || ZONES.normal) : null; }
function zoneGap(k) { const z = zoneNow(); return (z && z[k]) ? z[k] : 1; }
function villainWeightMap() {
  const z = zoneNow();
  const w = {};
  if (typeof VILLAIN_FAMILY === 'undefined') { VILLAIN_ORDER.forEach(function (k) { w[k] = 1; }); return w; }
  VILLAIN_ORDER.forEach(function (k) {
    if (!z) { w[k] = 1; return; }
    const fam = VILLAIN_FAMILY[k] || 'base';
    if (fam === 'kid') w[k] = z.kidW;
    else if (fam === 'teen') w[k] = z.adultW;
    else if (fam === 'aju') w[k] = (z.adultW >= 1 ? Math.max(1, z.adultW * 0.6) : (z.adultW * 0.8 + 0.2));
    else w[k] = z.adultW;
  });
  return w;
}
function menuWeight(menu, w) {
  if (!w) return 1;
  if (w[menu.id] !== undefined) return w[menu.id];
  if (w[menu.cat] !== undefined) return w[menu.cat];
  return 1;
}
function pickMenuForOrder() {
  const z = zoneNow();
  if (!z || !z.orderW || !Object.keys(z.orderW).length) return pick(MENU);
  let total = 0;
  const ws = MENU.map(function (m) { const x = Math.max(0, menuWeight(m, z.orderW)); total += x; return x; });
  let r = Math.random() * total;
  for (let i = 0; i < MENU.length; i++) { r -= ws[i]; if (r <= 0) return MENU[i]; }
  return pick(MENU);
}
function pickComplaintDef() {
  const z = zoneNow();
  const pcMul = (typeof PcUpgrade !== 'undefined') ? PcUpgrade.lagFactor() : 1;   // v6.0: 🖥️ 컴퓨터 업그레이드 Lv.마다 렉·장비 민원 ↓
  let total = 0;
  const ws = COMPLAINTS.map(function (c) {
    let x = (z && z.noiseW !== undefined) ? ((c.id === 'noise') ? z.noiseW : 1) : 1;
    if (c.id === 'lag' || c.id === 'gear') x *= pcMul;
    x = Math.max(0.01, x);
    total += x; return x;
  });
  let r = Math.random() * total;
  for (let i = 0; i < COMPLAINTS.length; i++) { r -= ws[i]; if (r <= 0) return COMPLAINTS[i]; }
  return pick(COMPLAINTS);
}

// '이마을' 시그니처 룩: 로블록스 R6 6블록 · 노란-탠 피부 · 민머리 · 검은 상의(#1C1F26) · 파란 바지(#2563C9)
const MAEUL = {
  skin: '#F2C98A', hairHex: '#16161c', hairName: '민머리', hairStyle: 'bald',
  capHex: null, capName: null, glasses: 'none', beard: 'none', mole: 'none',
  eyes: 'round', brow: 'flat', mouth: 'smile', shirtHex: '#1C1F26', pantsHex: '#2563C9'
};
const SKINS = ['#F2C98A', '#E9BE79', '#F7D9A6', '#D8A468', '#C08A55', '#FFD7B0'];
const SKIN_MAEUL = ['#F2C98A', '#E9BE79', '#F7D9A6', '#F2C98A', '#E9BE79']; // 기본 손님 다수가 이마을 노란-탠
const HAIR_COLORS = [['검정', '#16161c'], ['갈색', '#5a3518'], ['밤색', '#7b4a20'], ['금발', '#e0b040'], ['빨강', '#c94040'], ['회색', '#8d8f9c']];
const HAIR_STYLES = ['short', 'bowl', 'wave', 'bob'];
const HAIR_NAMES = { bald: '민머리', short: '스포츠', bowl: '바가지', wave: '웨이브', bob: '단발' };
const CAPS = [['빨강', '#ff3b5c'], ['파랑', '#2f7bff'], ['초록', '#19c37d'], ['노랑', '#ffd23f'], ['보라', '#b45cff'], ['검정', '#22232b']];
const EYE_TYPES = ['round', 'sharp', 'droopy'];
const BROW_TYPES = ['flat', 'sly', 'raised', 'sad'];
const MOUTH_TYPES = ['smile', 'smile', 'smirk', 'flat'];
const SHIRTS = ['#2E4A8F', '#8E2F3A', '#2F7A4E', '#E8E2D0', '#5B3E96', '#D9772B', '#3FA3C9', '#C94A7A'];
const PANTS = ['#2563C9', '#2B2F3A', '#4A4A52', '#5A3A22', '#3A4A7A', '#1C1F26'];
const SURNAMES = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권', '황', '안', '송', '류', '홍'];
const GIVEN = ['민준', '서준', '도윤', '예준', '시우', '하준', '주원', '지호', '지후', '준우', '준서', '건우', '현우', '우진', '선우', '서연', '서윤', '지우', '서현', '하윤', '지유', '윤서', '채원', '지민', '수아', '지아', '하은', '가은', '유나', '다은', '소율', '시은', '예린', '아린', '수빈', '유진', '나연'];
const TYPO = { '준': '줜', '민': '밈', '우': '욱', '서': '셔', '연': '열', '호': '흐', '윤': '률', '하': '항', '도': '돗', '지': '짇', '수': '쉬', '아': '안', '나': '낙', '유': '류', '진': '짐', '원': '왼', '현': '헌', '건': '껀', '은': '언', '채': '챼', '가': '갸', '린': '릳', '빈': '븐', '율': '륩', '석': '셕', '훈': '훗', '영': '엉', '희': '힝', '담': '닮', '슬': '슫', '별': '벼', '솔': '속', '결': '겯', '온': '옫', '후': '휴' };

// 전국 실제 시·군·구 주소 풀 (32곳) — 도로명 + 번지 랜덤, 도장은 해당 지자체장과 정확히 일치
const ADDR_POOL = [
  { region: '서울특별시', city: '강남구', seal: '강남구청장', roads: ['테헤란로', '강남대로', '삼성로', '선릉로'] },
  { region: '서울특별시', city: '마포구', seal: '마포구청장', roads: ['양화로', '홍익로', '월드컵로', '신촌로'] },
  { region: '서울특별시', city: '송파구', seal: '송파구청장', roads: ['올림픽로', '송파대로', '백제고분로', '위례성대로'] },
  { region: '서울특별시', city: '종로구', seal: '종로구청장', roads: ['종로', '세종대로', '삼청로', '율곡로'] },
  { region: '서울특별시', city: '영등포구', seal: '영등포구청장', roads: ['여의대로', '영중로', '당산로', '선유로'] },
  { region: '부산광역시', city: '해운대구', seal: '해운대구청장', roads: ['해운대로', '센텀로', '좌동로', '달맞이길'] },
  { region: '부산광역시', city: '부산진구', seal: '부산진구청장', roads: ['중앙대로', '가야대로', '서면로', '동평로'] },
  { region: '대구광역시', city: '수성구', seal: '수성구청장', roads: ['달구벌대로', '동대구로', '무열로', '범어로'] },
  { region: '대구광역시', city: '달서구', seal: '달서구청장', roads: ['월배로', '성서로', '와룡로', '호산로'] },
  { region: '인천광역시', city: '연수구', seal: '연수구청장', roads: ['송도과학로', '컨벤시아대로', '청능대로', '앵고개로'] },
  { region: '인천광역시', city: '남동구', seal: '남동구청장', roads: ['인주대로', '백범로', '예술로', '논현로'] },
  { region: '광주광역시', city: '서구', seal: '서구청장', roads: ['상무대로', '무등로', '화정로', '죽봉대로'] },
  { region: '대전광역시', city: '유성구', seal: '유성구청장', roads: ['대학로', '계룡로', '온천로', '엑스포로'] },
  { region: '울산광역시', city: '남구', seal: '남구청장', roads: ['삼산로', '돋질로', '번영로', '왕생로'] },
  { region: '세종특별자치시', city: '', seal: '세종특별자치시장', roads: ['한누리대로', '세종로', '나성로', '보듬로'] },
  { region: '경기도', city: '수원시', seal: '수원시장', roads: ['수원로', '권선로', '팔달로', '영통로'] },
  { region: '경기도', city: '성남시', seal: '성남시장', roads: ['판교역로', '분당로', '수정로', '중앙로'] },
  { region: '경기도', city: '고양시', seal: '고양시장', roads: ['일산로', '호수로', '백마로', '중앙로'] },
  { region: '경기도', city: '용인시', seal: '용인시장', roads: ['용인대로', '포은대로', '백옥대로', '중부대로'] },
  { region: '경기도', city: '부천시', seal: '부천시장', roads: ['길주로', '부흥로', '소사로', '조마루로'] },
  { region: '강원특별자치도', city: '춘천시', seal: '춘천시장', roads: ['중앙로', '후평로', '석사로', '퇴계길'] },
  { region: '강원특별자치도', city: '강릉시', seal: '강릉시장', roads: ['경강로', '임영로', '해안로', '원당로'] },
  { region: '강원특별자치도', city: '원주시', seal: '원주시장', roads: ['시청로', '봉산로', '무실로', '건강로'] },
  { region: '충청북도', city: '청주시', seal: '청주시장', roads: ['상당로', '사직대로', '대성로', '2순환로'] },
  { region: '충청남도', city: '천안시', seal: '천안시장', roads: ['만남로', '천안대로', '번영로', '충절로'] },
  { region: '전라북도', city: '전주시', seal: '전주시장', roads: ['백제대로', '기린대로', '팔달로', '홍산로'] },
  { region: '전라남도', city: '여수시', seal: '여수시장', roads: ['좌수영로', '여문로', '시청로', '국동로'] },
  { region: '경상북도', city: '포항시', seal: '포항시장', roads: ['포항대로', '희망로', '새천년대로', '중앙로'] },
  { region: '경상남도', city: '창원시', seal: '창원시장', roads: ['원이대로', '중앙대로', '창원대로', '해안로'] },
  { region: '제주특별자치도', city: '제주시', seal: '제주시장', roads: ['연삼로', '노형로', '중앙로', '1100로'] },
  { region: '제주특별자치도', city: '서귀포시', seal: '서귀포시장', roads: ['일주서로', '태평로', '동홍로', '중앙로'] },
  { region: '경기도', city: '화성시', seal: '화성시장', roads: ['경기대로', '동탄대로', '봉담로', '향남로'] }
];

function randomAddress() {
  const p = pick(ADDR_POOL);
  const road = pick(p.roads);
  const num = rndInt(101, 399);
  const text = p.region + ' ' + (p.city ? p.city + ' ' : '') + road + ' ' + num;
  return { text: text, seal: p.seal, region: p.region, city: p.city, road: road, num: num };
}

function cloneLook(l) {
  return {
    skin: l.skin, hairStyle: l.hairStyle, hairHex: l.hairHex, hairName: l.hairName,
    capHex: l.capHex, capName: l.capName, beanieHex: l.beanieHex, glasses: l.glasses, beard: l.beard, mole: l.mole,
    eyes: l.eyes, brow: l.brow, mouth: l.mouth, shirtHex: l.shirtHex, pantsHex: l.pantsHex
  };
}
function randomLook() {
  const skin = pick(SKIN_MAEUL);
  const bald = Math.random() < 0.52;
  let hairStyle = 'bald', hairHex = MAEUL.hairHex, hairName = '민머리';
  if (!bald) {
    hairStyle = pick(HAIR_STYLES);
    const hc = pick(HAIR_COLORS);
    hairHex = hc[1]; hairName = hc[0];
  }
  let cap = null;
  if (hairStyle === 'bald' && Math.random() < 0.26) cap = pick(CAPS);
  let glasses = 'none';
  const gr = Math.random();
  if (gr < 0.14) glasses = 'black'; else if (gr < 0.24) glasses = 'gold';
  let beard = 'none';
  if (Math.random() < 0.12) beard = Math.random() < 0.55 ? 'mustache' : 'marker';
  let mole = 'none';
  if (Math.random() < 0.28) mole = pick(['cheekL', 'cheekR', 'underL', 'underR']);
  return {
    skin: skin, hairStyle: hairStyle, hairHex: hairHex, hairName: hairName,
    capHex: cap ? cap[1] : null, capName: cap ? cap[0] : null,
    glasses: glasses, beard: beard, mole: mole,
    eyes: pick(EYE_TYPES), brow: pick(BROW_TYPES), mouth: pick(MOUTH_TYPES),
    shirtHex: Math.random() < 0.55 ? MAEUL.shirtHex : pick(SHIRTS),
    pantsHex: Math.random() < 0.7 ? MAEUL.pantsHex : pick(PANTS)
  };
}
function typoName(name) {
  const last = name[name.length - 1];
  const rep = TYPO[last];
  if (rep) return name.slice(0, -1) + rep;
  return name.slice(0, -1) + 'ᆺ';
}
function birthStr(b) {
  const p = (n) => String(n).padStart(2, '0');
  return `${b.y}.${p(b.m)}.${p(b.d)}`;
}
function idNumberStr(b, rndDigit) {
  const yy = String(b.y).slice(2);
  const p = (n) => String(n).padStart(2, '0');
  return `${yy}${p(b.m)}${p(b.d)}-${rndDigit}******`;
}
// 위조(fakePhoto): 증명사진과 실제 얼굴이 '다른 사람처럼' 확 보이되 1초 스캔하면 속을 만한 차이
function makeFakePhotoLook(look) {
  const photo = cloneLook(look);
  const kinds = ['hair', 'glasses', 'mole', 'beard', 'skin', 'brow', 'cap'];
  const kind = pick(kinds);
  if (kind === 'hair') {
    if (look.capHex) {
      photo.capHex = null; photo.capName = null;
      photo.hairStyle = pick(HAIR_STYLES); const hc = pick(HAIR_COLORS); photo.hairHex = hc[1]; photo.hairName = hc[0];
    } else if (look.hairStyle === 'bald') {
      photo.hairStyle = pick(HAIR_STYLES);
      const hc = pick(HAIR_COLORS); photo.hairHex = hc[1]; photo.hairName = hc[0];
    } else {
      photo.hairStyle = 'bald'; photo.hairHex = MAEUL.hairHex; photo.hairName = '민머리';
    }
  } else if (kind === 'glasses') {
    photo.glasses = look.glasses === 'none' ? pick(['black', 'gold']) : 'none';
  } else if (kind === 'mole') {
    photo.mole = look.mole === 'none' ? pick(['cheekL', 'cheekR', 'underL', 'underR']) : 'none';
  } else if (kind === 'beard') {
    photo.beard = look.beard === 'none' ? 'marker' : 'none';
  } else if (kind === 'skin') {
    const others = SKINS.filter(function (h) { return h !== look.skin && h !== '#FFD7B0'; });
    photo.skin = pick(others);
    if (photo.skin === look.skin) photo.skin = '#D8A468';
  } else if (kind === 'brow') {
    photo.brow = pick(BROW_TYPES.filter(function (b) { return b !== look.brow; }));
    photo.eyes = pick(EYE_TYPES.filter(function (e) { return e !== look.eyes; }));
  } else { // cap
    if (look.capHex) { photo.capHex = null; photo.capName = null; }
    else { const c = pick(CAPS); photo.capHex = c[1]; photo.capName = c[0]; photo.hairStyle = 'bald'; photo.hairHex = MAEUL.hairHex; photo.hairName = '민머리'; }
  }
  return photo;
}
/* v6.0 (#15651): 🧒 잼민이 손님 룩 — 작은 체형(scale 0.62) + 밝은 옷 + 가방/모자/초등학생 룩 */
function makeKidLookV6() {
  const l = randomLook();
  l.hairStyle = pick(['bowl', 'short', 'bob']); l.hairHex = '#16161c'; l.hairName = '검정';
  l.beard = 'none'; l.glasses = 'none';
  if (Math.random() < 0.55) { const cap = pick([['#ff3b5c', '빨강'], ['#35c9ff', '파랑'], ['#ffd23f', '노랑'], ['#3ddc84', '초록'], ['#b06bff', '보라']]); l.capHex = cap[0]; l.capName = cap[1]; }
  else { l.capHex = null; l.capName = null; }
  l.shirtHex = pick(['#ff5a5a', '#35c9ff', '#ffd23f', '#7dffc4', '#ff8fd0', '#ffe66b']);
  l.pantsHex = '#2b3560';
  l.eyes = 'round'; l.brow = 'flat'; l.mouth = pick(['smile', 'grin']);
  return l;
}
/* v6.0.4 (#16010): 가족 유형별 외형 — 입장 때 딱 한 번 적용되고 퇴장까지 바뀌지 않는다 */
const ARCHETYPE_FAMILY_LABEL = { base: '일반 성인', kid: '잼민이', aju: '아줌마', teen: '비행청소년', bj: 'BJ', couple: '커플' };
function applyArchetypeLook(fam, look) {
  const l = cloneLook(look || MAEUL);
  if (fam === 'aju') return cloneLook(AJUMMA_LOOK);          // 파마머리 + 꽃무늬 조끼(옵션은 lookOpts)
  if (fam === 'teen') {
    l.shirtHex = pick(['#1c1f2e', '#3a1f2e', '#2a2a3a', '#41203a']); l.pantsHex = '#2b2f3a';
    l.hairStyle = pick(['short', 'bowl']); l.hairHex = '#16161c'; l.hairName = '검정';
    const cap = pick([['#ff3b5c', '빨강'], ['#22232b', '검정'], ['#2f7bff', '파랑']]);
    l.capHex = cap[0]; l.capName = cap[1]; l.beanieHex = null;
    l.eyes = 'sharp'; l.brow = 'sly'; l.mouth = 'smirk'; l.beard = 'none';
    return l;
  }
  if (fam === 'bj') {
    l.shirtHex = pick(['#ff5fa2', '#9b5cff', '#35c9ff', '#ffd23f']); l.capHex = null; l.capName = null; l.beanieHex = null;
    l.glasses = 'none'; l.beard = 'none';
    return l;
  }
  if (fam === 'couple') {
    l.shirtHex = pick(['#ff8fd0', '#ffb3d1', '#ff6fa5']); l.beard = 'none'; l.beanieHex = null;
    return l;
  }
  return l;
}
function makeGuestData(cfg, opts) {
  opts = opts || {};
  const roll = Math.random();
  let type;
  if (roll < cfg.adultRate) type = 'adult';
  else if (roll < cfg.adultRate + cfg.minorRate) type = 'minor';
  else type = Math.random() < 0.5 ? 'fakePhoto' : 'fakeName';

  let look = randomLook();
  // v6.0 (#15651): 🏃 잼민이 타임(13:00~15:59)엔 일반 손님 외형도 작은 체형 잼민이 비율을 확 높인다!
  let kid = false;
  // v6.0.1: 🧒 잼민이 모드 — 손님 100%가 작은 체형(scale 0.62) 잼민이!
  if (cfg && cfg.isKid) { kid = true; look = makeKidLookV6(); type = 'minor'; }
  try {
    if (!kid) {
      const z0 = zoneNow();
      const gm = gameMinutesAt(S.time);
      const inKid = (z0 && z0.id === 'kid') || (gm >= 13 * 60 && gm < 16 * 60);
      if (inKid && Math.random() < ((z0 && z0.id === 'kid') ? 0.72 : 0.55)) { kid = true; look = makeKidLookV6(); type = 'minor'; }
    }
  } catch (e) {}
  // v6.0.4 (#16010): 디버그/검증용 가족 유형 강제(opts.family) — 일반 입장은 아래에서 랜덤 배정
  if (opts.family === 'kid') { kid = true; type = 'minor'; look = makeKidLookV6(); }
  else if (opts.family) { kid = false; }
  if (!kid && type === 'minor' && Math.random() < 0.3) look.beard = Math.random() < 0.5 ? 'mustache' : 'marker'; // 2010년생인데 수염?!
  if (kid) look.beard = 'none';
  /* v6.0.4 (#16010): 🧬 입장 시 정체성(가족 유형) 고정 — 퇴장할 때까지 절대 바뀌지 않는다!
     base(일반 성인) · kid(잼민이) · aju(아줌마) · teen(비행청소년) · bj(BJ) · couple(커플) */
  let family = 'base';
  if (kid) family = 'kid';
  else if (opts.family && opts.family !== 'kid') family = opts.family;
  else {
    let gm0 = 0; try { gm0 = gameMinutesAt(S.time); } catch (e) {}
    if (gm0 >= 21 * 60 && type === 'minor' && Math.random() < 0.65) family = 'teen';
    else if (type !== 'minor') {
      const r = Math.random();
      if (r < 0.24) family = 'aju';
      else if (gm0 >= 16 * 60 && r < 0.38) family = 'bj';
      else if (gm0 >= 16 * 60 && r < 0.50) family = 'couple';
    }
  }
  if (family === 'aju' || family === 'teen' || family === 'bj' || family === 'couple') look = applyArchetypeLook(family, look);
  const claimedName = pick(SURNAMES) + pick(GIVEN);
  let idName = claimedName;
  let photoLook = cloneLook(look);
  let birth;
  if (type === 'minor') birth = { y: rndInt(2009, 2011), m: rndInt(1, 12), d: rndInt(1, 28) };
  else birth = { y: rndInt(1994, 2007), m: rndInt(1, 12), d: rndInt(1, 28) };

  if (type === 'fakePhoto') photoLook = makeFakePhotoLook(look);
  if (type === 'fakeName') idName = typoName(claimedName);

  const backDigit = birth.y < 2000 ? (Math.random() < 0.5 ? 1 : 2) : (Math.random() < 0.5 ? 3 : 4);
  const addr = randomAddress();
  return {
    type: type, kid: kid, family: family, archetype: (family === 'base' ? 'adult' : family),
    look: look, lookOpts: (family === 'aju' ? { apronHex: 0xd94a8a, badgeText: null, flowers: AJUMMA_FLOWERS } : null),
    claimedName: claimedName, idName: idName, photoLook: photoLook, birth: birth,
    idNum: idNumberStr(birth, backDigit),
    addr: addr.text, seal: addr.seal, region: addr.region, city: addr.city,
    correctPass: type === 'adult'
  };
}

function dayConfig(day, modeId) {
  // v5.6: 게임 모드별 설정
  //  🌙 야간 알바(5분): 현실 60초(1분) = 게임 1시간 · 18:00~23:00 (게임 5시간 = 300초)
  //      18:00~21:59 자유입장 240초(4분) → 22:00 야간 단속 방송·신분증 검사 → 22:00~22:59 야간 단속 60초(1분) → 23:00 퇴근 정산
  //  ☀️ 종일 알바(15분): 07:00~24:00 (게임 17시간 = 900초, secPerGameMin ≈ 0.882초) · 4단계 타임존(아침→잼민이→평범→성인 민폐)
  //  ♾️ 무한 모드: 종일 알바 4타임을 멘탈(❤️3)이 0이 될 때까지 Day 1→2→3… 무한 반복
  // 게임 시간 기준 근무시간이 모드별로 정해져 있어 기본 시급(2027 최저시급 10,700원/h)·PC 이용료(1,500원/h)·보너스 밸런스는 모드가 달라도 동일한 공식!
  modeId = modeIdOf(modeId || selectedModeId());
  const M = GAME_MODES[modeId];
  const isKid = M.id === 'kidmode';                             // v6.0.1: 🧒 잼민이 모드(5분 · 13:00~18:00)
  const isFull = (M.id === 'fullday' || M.id === 'endless');    // 종일/무한만 4단계 타임존
  const spanMin = M.endMin - M.startMin;                       // 야간/잼민이: 300분 · 종일/무한: 1020분
  const secPerGameMin = M.shiftLen / spanMin;                  // 야간: 1초 · 종일/무한: ≈0.882초 (1 게임분당 현실 초)
  const secPerGameHour = M.shiftLen / (spanMin / 60);          // 야간: 60초 · 종일/무한: ≈52.94초 (1 게임시간당 현실 초)
  return {
    gameMode: M.id, isFull: isFull, isEndless: M.id === 'endless', isKid: isKid,
    startMin: M.startMin,
    endMin: M.endMin,
    nightMin: M.nightMin,
    secPerGameMin: secPerGameMin,
    secPerGameHour: secPerGameHour,
    pcRatePerHour: TIME_SCALE.pcRatePerHour,
    shiftLen: M.shiftLen,
    scaleLabel: isKid ? '1분=1시간 · 13:00~18:00' : (isFull ? '한 판 15분=게임 17시간' : '1분=1시간'),
    zones: isFull ? ZONE_SPANS : (isKid ? KIDMODE_ZONES : null),
    kidOrderW: isKid ? ZONES.kidmode.orderW : null,
    mentalMax: M.id === 'endless' ? 3 : Math.min(5, 3 + Math.floor((day - 1) / 2)),
    guestInterval: Math.max(7.5, 18 - (day - 1) * 1.6),          // Day1 18초 간격 (타임존 배율은 zone.guestGap)
    // v5.3: 손님 인내심 전반 ×1.6~1.8 (음식 주문 +70% · 민원/수리 +75% · 신분증 +60%)
    orderPatience: Math.max(32, 46 - (day - 1) * 1.8),          // v5.6: 한 판 5분 템포 — Day1 46초(주문 인내심, 실제 초)
    orderWaitBefore: () => rnd(1.6, 3.6),
    orderWaitAfter: () => rnd(4.5, 9.5),
    stayMin: 50, stayMax: 78,             // v5.6: 현실 50~78초 = 야간 50~78분(종일 ≈57~88분) · 한 판에 좌석 3~4번 회전
    eatTime: Math.max(4.0, 5.6 - (day - 1) * 0.15),
    // v6.0: 빌런 21종(기본 6 + 패밀리 15) — "빈도가 잦지 않고 양도 많지 않게" 여유롭게!
    // v6.0.2 (#15876): 빌런 출현 빈도 UP — 더 재밌게 체감되는 템포! (Day1 첫 빌런 52초 · 간격 46초 · Day3+ 동시 2명)
    angryFirst: Math.max(38, 52 - (day - 1) * 1.6),            // Day1 52초 → Day5 45.6초 → 최소 38초
    angryInterval: Math.max(30, 46 - (day - 1) * 1.2),         // Day1 46초 → Day5 41.2초 → 최소 30초
    angryDur: Math.max(14, 20 - (day - 1) * 0.6),              // 대응 유예 14~20초
    maxAngry: day >= 3 ? 2 : 1,                                // v6.0.2 (#15876): Day1~2 1명 · Day3+ 동시 2명
    maxGuests: 4,                                             // v6.0 (#15651): 입구 대기 4명 (야간 신분증 검사 시간대엔 3명)
    dirtyAuto: Math.max(13, 20 - (day - 1) * 0.7),            // v6.0 (#15651): 더러운 빈자리 자동 정리까지(초) — 회전 병목 방지
    idTime: Math.max(16, 26 - (day - 1) * 1.5),
    checkTime: Math.max(28, 42 - (day - 1) * 1.5),
    // v5.3: 문 앞 신분증 검사 대기 인내심(고정) — 통과 후 빈자리 대기 30초
    guestPatience: 42,
    passedPatience: 30,                                       // v6.0 (#15651): 빈자리 대기 48→30초 (문 앞 적체 완화)
    adultRate: isKid ? 0 : Math.max(0.42, 0.58 - (day - 1) * 0.03),   // v6.0.1: 잼민이 모드 — 성인 0% · 잼민이 100%
    minorRate: isKid ? 1 : 0.3,
    // v5: 카운터 POS 민원 접수 간격 · 인내심
    complainFirst: () => rnd(10, 18),                         // v5.6: 한 판 5분 템포
    complainEvery: () => rnd(17, 30),
    complainPatience: Math.max(28, 46 - (day - 1) * 1.6),      // Day1 46초
    coalesce: 1
  };
}
function gameMinutesAt(timeSec) { const c = (typeof S !== 'undefined' && S && S.cfg) ? S.cfg : TIME_SCALE; return c.startMin + timeSec / c.secPerGameMin; }
function fmtClockMin(min) {
  // v5.6: 종일 모드의 24:00(자정)도 '24:00' 으로 표시 (반올림)
  const t = Math.round(min);
  if (t === 1440) return '24:00';
  const m = ((t % 1440) + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
}

/* =========================================================
   레이아웃 상수 (v5.1 — 사용자 손도면 그대로!)
   도면(아래→위): 입구(하단 왼쪽) · 시간계산(입구 바로 오른쪽 하단 중앙) · 음료 판매대(왼쪽 벽) ·
   조리실(왼쪽 벽): 왼쪽 세로 조리대(가스레인지 4화구) · 가운데 입장 가능 구역(걸어 들어가는 열린 통로!) ·
   오른쪽 세로 모니터 카운터(위 민원접수 · 아래 주문 모니터, 남쪽 아래는 출입구로 열림)
   컴퓨터 존: 왼쪽 2열 × 5행 = 10석(1~10번) + 오른쪽 2열 × 7행 = 14석(11~24번) = 24석
   세로 통로: A↔B · B↔C · C↔D 모두 열려 있음 + 행 사이 가로 통로
   L자 벽: 시간계산 오른쪽에서 위로 올라가 오른쪽 컴퓨터 존 아래쪽 경계
   ========================================================= */
const L = {
  halfW: 6.2, zFar: -10.1, zNear: 10.96, backZ: -9.98,
  // ---- 좌석: 4열(A,B = 왼쪽 존 / C,D = 오른쪽 존) × 7행(왼쪽 존은 앞 5행만) ----
  // v5.1: 열 간격을 조금 넓혀 A↔B·B↔C·C↔D 세로 통로를 넉넉히 확보(시각 간격 1.38 / 1.40 / 1.76)
  colX: [-5.06, -1.82, 1.44, 5.06],
  rowZ: [-8.9, -6.7, -4.5, -2.3, -0.1, 2.1, 4.3],
  deskOff: -0.66,      // 책상 중심 = 의자 z - 0.66
  serveOff: 0.72,      // 서빙/상호작용 지점 = 의자 z + 0.72 (행 사이 통로 한가운데)
  // ---- 충돌 슬림 박스 (보이는 본체보다 살짝 슬림하게!) ----
  slimDeskHalf: 0.84,  // 보이는 책상 상판 반폭 0.93 → 충돌 0.84
  slimDeskZ0: -1.06, slimDeskZ1: -0.24,   // 보이는 책상 z -1.11..-0.21 → 슬림
  slimChairHalf: 0.30,                    // 보이는 의자 팔걸이 반폭 0.36 → 슬림
  slimChairZ0: -0.28, slimChairZ1: 0.30,  // 의자 뒤 등받이 돌출도 슬림하게(0.315→0.30)
  // ---- 입구 (하단 왼쪽) ----
  doorZ: 10.86,
  door: { x0: -6.05, x1: -4.02, cx: -5.035, z: 10.86 },
  doorSpawn: { x: -5.03, z: 10.4 },
  // ---- 시간계산 부스 (입구 바로 오른쪽, 하단 중앙) ----
  kiosk: { x0: -3.12, x1: -1.28, cx: -2.2, z0: 9.4, z1: 10.55 },
  kioskRoute: { x: -2.2, z: 8.95 },
  // ---- 음료 판매대 (왼쪽 벽, 입구 위) ----
  drinks: { x0: -6.1, x1: -3.64, z0: 6.03, z1: 8.24, cx: -4.87, cz: 7.135 },
  // ---- 조리실 (왼쪽 벽 / v5.1 입장 가능 구역 오픈!) ----
  kitchen: { x0: -6.08, x1: -3.14, z0: 1.15, z1: 5.92, cx: -4.61, cz: 3.535 },
  stove: { x0: -6.08, x1: -5.14, z0: 1.15, z1: 5.92, cx: -5.61, cz: 3.535 },         // 왼쪽 세로 조리대(4화구)
  monCounter: { x0: -3.74, x1: -3.14, z0: 1.15, z1: 4.40, cx: -3.44, cz: 2.775 },   // 오른쪽 세로 모니터 카운터
  passage: { x0: -5.14, x1: -3.74, z0: 1.15, z1: 5.92, cx: -4.44, cz: 3.535 },      // 가운데 입장 가능 구역(열린 바닥 통로)
  kitchenWall: { x0: -6.12, x1: -3.10, z0: 0.99, z1: 1.16, cx: -4.61, cz: 1.075 },  // 조리실 북쪽 낮은 벽
  entryOpen: { z: 4.46 },                                                             // 모니터 카운터 남쪽 = 출입구(열림)
  monX: -4.02,            // v5.2: 안쪽(서쪽)으로 회전한 민원접수·주문 모니터 앞 — 조리실 입장 가능 구역 안
  monComplaintZ: 1.70,
  monOrderZ: 2.56,
  burners: [{ x: -5.61, z: 1.86 }, { x: -5.61, z: 2.98 }, { x: -5.61, z: 4.10 }, { x: -5.61, z: 5.22 }],
  traySlots: [{ x: -3.52, z: 3.20 }, { x: -3.52, z: 3.68 }, { x: -3.52, z: 4.16 }],
  trayBoard: { x: -3.52, z0: 2.99, z1: 4.37 },
  kitchenStand: { x: -4.62, z: 2.98 },   // 조리실 입장 가능 구역 안 · 화구 앞(조리 시작 위치)
  trayStand: { x: -4.28, z: 3.68 },      // 입장 가능 구역 안 · 완성 접시 트레이 앞
  counterStand: { x: -2.38, z: 2.56 },   // 홀 쪽 주문 모니터 앞 카운터(POS)
  // ---- L자 벽: 조리실 앞 홀 오른쪽에서 올라가 오른쪽 컴퓨터 존 아래 경계 ----
  lWallX: -0.19, lWallZ: 5.56,
  // ---- 로비 (하단 왼쪽: 입구·시간계산·음료 판매대 앞) ----
  lobby: { x0: -6.2, x1: -0.19, z0: 5.56, z1: 10.96 },
  guestSpots: [{ x: -4.72, z: 9.5 }, { x: -3.3, z: 9.0 }, { x: -1.05, z: 8.45 }, { x: -2.3, z: 10.15 }],   // v6.0 (#15651): 입구 대기 슬롯 4개 — 유입 병목 완화
  albaStart: { x: -2.3, z: 6.5 },
  // ---- v6.0: 🚬 흡연실 유리 부스 (로비 오른쪽 바깥 · 서쪽 문 개통 z 7.45~9.05) ----
  smoke: {
    x0: 0.95, x1: 5.25, z0: 6.20, z1: 10.20,
    cx: 3.10, cz: 8.20,
    doorX: 0.86, doorZ0: 7.45, doorZ1: 9.05,
    stand: { x: 2.75, z: 8.30 },
    buttSpots: [{ x: 1.75, z: 9.25 }, { x: 2.65, z: 9.45 }, { x: 3.55, z: 9.20 }]
  },
  // ---- 고정 충돌 장애물 ----
  obstacleRects: [
    { x0: -6.30, x1: -5.06, z0: 1.10, z1: 5.98 },    // 조리대(가스레인지 4화구)
    { x0: -3.80, x1: -3.02, z0: 1.10, z1: 4.46 },    // 모니터 카운터 (그 아래 z>4.46 은 출입구!)
    { x0: -6.12, x1: -3.10, z0: 0.97, z1: 1.17 },    // 조리실 북쪽 낮은 벽
    { x0: -6.30, x1: -3.50, z0: 6.00, z1: 8.30 },    // 음료 판매대
    { x0: -3.26, x1: -1.14, z0: 9.30, z1: 10.90 }    // 시간계산 부스
  ]
};
// 좌석 번호 배치: 1~10 = 왼쪽 존(A,B열 × 5행, 위→아래·왼→오른) / 11~24 = 오른쪽 존(C,D열 × 7행)
function seatPosOf(id) {
  if (id <= 10) { const i = id - 1; return { row: Math.floor(i / 2), col: i % 2, zone: 'L' }; }
  const i = id - 11; return { row: Math.floor(i / 2), col: 2 + (i % 2), zone: 'R' };
}

/* =========================================================
   v5.3: 단일 충돌 물리 엔진 (Single Source of Truth)
   - 렌더링에 쓰이는 가구·구조물의 '화면상 발판(footprint)'에서 COLLIDERS를 그대로 생성
     (PC 책상 24개 = 상판+모니터+본체 / 의자 / 조리대 / 모니터 카운터 / 음료 매대 / 키오스크 / ㄱ자 파티션 / 외벽)
   - 이동은 원-대-사각형(Circle vs AABB) 정밀 밀어내기(push-out) + 서브스텝(터널링 0)
     → 어떤 각도·속도로 비벼도 가구 내부로 절대 진입 불가, 벽면 슬라이딩은 부드럽게!
   ========================================================= */
const PLAYER_R = 0.26;          // 플레이어 충돌 반경 (원)
const NPC_R = 0.20;             // 직원·손님 길찾기 여유 반경
const DESK_FP = { halfW: 0.93, halfD: 0.45 };              // 책상 상판+모니터+본체 발판 (책상 중심 dz 기준)
const CHAIR_FP = { halfW: 0.36, back: 0.32, front: 0.31 }; // 의자(팔걸이·등받이 포함) 발판 (좌석 z 기준)
const COLLIDERS = [];
(function buildColliders() {
  const add = function (kind, x0, x1, z0, z1, ref) { COLLIDERS.push({ kind: kind, x0: x0, x1: x1, z0: z0, z1: z1, ref: ref }); };
  // 1) 외벽 · 파티션 (내부 경계면 기준)
  add('wall', -99, -6.10, -99, 99);              // 왼쪽 외벽
  add('wall', 6.10, 99, -99, 99);                // 오른쪽 외벽
  add('wall', -99, 99, -99, -9.96);              // 뒤쪽 외벽
  add('wall', -99, 99, 10.74, 99);               // 앞쪽(입구) 외벽
  // v6.0: ㄱ자 파티션 바깥 → 🚬 흡연실 유리 부스 + 복도(문 개통: 로비 ↔ 복도 ↔ 흡연실)
  add('wall', -0.22, 0.95, 5.50, 7.45);         // 파티션 바깥 북쪽(복도 위쪽 벽 포함)
  add('wall', -0.22, 0.95, 9.05, 99);           // 파티션 바깥 남쪽(복도 아래쪽 벽)
  add('wall', 0.95, 5.40, 6.05, 6.20);          // 흡연실 북쪽 유리벽
  add('wall', 0.95, 5.40, 10.20, 10.35);        // 흡연실 남쪽 유리벽
  add('wall', 5.25, 5.40, 6.05, 10.35);         // 흡연실 동쪽 유리벽
  add('wall', 5.40, 99, 5.50, 99);              // 부스 바깥 동쪽
  add('wall', 0.95, 99, 5.50, 6.05);            // 부스 위쪽 바깥
  // 2) 고정 가구 — 렌더링 좌표(L.*)에서 그대로 발판 생성 (하드코딩 불일치 0)
  add('stove', L.stove.x0 - 0.03, L.stove.x1 + 0.03, L.stove.z0 - 0.03, L.stove.z1 + 0.03);                              // 조리대(가스레인지 4화구)
  add('moncounter', L.monCounter.x0 - 0.05, L.monCounter.x1 + 0.05, L.monCounter.z0 - 0.03, L.monCounter.z1 + 0.03);      // 모니터 카운터
  add('drinks', L.drinks.x0 - 0.04, L.drinks.x1 + 0.04, L.drinks.z0 - 0.04, L.drinks.z1 + 0.04);                         // 음료 판매대
  add('kiosk', L.kiosk.x0 - 0.04, L.kiosk.x1 + 0.04, L.kiosk.z0 - 0.04, L.kiosk.z1 + 0.04);                              // 시간계산 키오스크
  // 3) PC 좌석 24개 — 책상(상판+모니터+본체) + 의자
  for (let id = 1; id <= 24; id++) {
    const sp = seatPosOf(id);
    const sx = L.colX[sp.col], sz = L.rowZ[sp.row], dz = sz + L.deskOff;
    add('desk', sx - DESK_FP.halfW, sx + DESK_FP.halfW, dz - DESK_FP.halfD, dz + DESK_FP.halfD, id);
    add('chair', sx - CHAIR_FP.halfW, sx + CHAIR_FP.halfW, sz - CHAIR_FP.back, sz + CHAIR_FP.front, id);
  }
})();
// 좌석 슬롯(그리기·호환용)
L.seatSlots = [];
for (let _sid = 1; _sid <= 24; _sid++) {
  const _sp = seatPosOf(_sid);
  L.seatSlots.push({ id: _sid, x: L.colX[_sp.col], z: L.rowZ[_sp.row], zone: _sp.zone });
}
// v5.3: 행 뒤 가로 통로(서빙/이동 가이드) — 의자 등받이 끝 ~ 다음 행 책상 발판 앞
const AISLES = L.rowZ.map(function (z, r) { return { z0: z + CHAIR_FP.front, z1: z + 2.2 - 1.11, full: r <= 4 }; });
// 세로 통로 3곳(A↔B · B↔C · C↔D) — 새 책상 발판 기준 열린 폭
L.colAisles = [
  { name: 'A↔B', x0: L.colX[0] + DESK_FP.halfW, x1: L.colX[1] - DESK_FP.halfW, z0: -9.96, z1: 0.96 },
  { name: 'B↔C', x0: L.colX[1] + DESK_FP.halfW, x1: L.colX[2] - DESK_FP.halfW, z0: -9.96, z1: 5.50 },
  { name: 'C↔D', x0: L.colX[2] + DESK_FP.halfW, x1: L.colX[3] - DESK_FP.halfW, z0: -9.96, z1: 5.50 }
];
function pointBlocked(x, z) {
  for (let i = 0; i < COLLIDERS.length; i++) {
    const c = COLLIDERS[i];
    if (x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return true;
  }
  return false;
}
function circleHitsCollider(c, x, z, r) {
  const nx = clamp(x, c.x0, c.x1), nz = clamp(z, c.z0, c.z1);
  const dx = x - nx, dz = z - nz;
  return dx * dx + dz * dz < r * r - 1e-9;
}
// 원(반지름 r)이 모든 사각형과 겹치지 않는가
function circleFree(x, z, r) {
  if (r === undefined) r = 0;
  for (let i = 0; i < COLLIDERS.length; i++) if (circleHitsCollider(COLLIDERS[i], x, z, r)) return false;
  return true;
}
// 원(반지름 r)을 모든 사각형 바깥으로 정밀 밀어내기 — 가장 가까운 면/모서리 방향으로 push-out
function resolveCircle(x, z, r) {
  if (r === undefined) r = PLAYER_R;
  for (let iter = 0; iter < 4; iter++) {
    let pushed = false;
    for (let i = 0; i < COLLIDERS.length; i++) {
      const c = COLLIDERS[i];
      const nx = clamp(x, c.x0, c.x1), nz = clamp(z, c.z0, c.z1);
      const dx = x - nx, dz = z - nz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r - 1e-9) continue;
      if (d2 > 1e-12) {
        const d = Math.sqrt(d2), push = r - d;
        x += (dx / d) * push; z += (dz / d) * push;
      } else {
        // 원 중심이 사각형 내부(옛 저장 위치·텔레포트) → 가장 가까운 면 바깥+반경으로 탈출
        const l = x - c.x0, rr = c.x1 - x, t = z - c.z0, b = c.z1 - z;
        const m = Math.min(l, rr, t, b);
        if (m === l) x = c.x0 - r;
        else if (m === rr) x = c.x1 + r;
        else if (m === t) z = c.z0 - r;
        else z = c.z1 + r;
      }
      pushed = true;
    }
    if (!pushed) break;
  }
  return { x: x, z: z };
}
// 서브스텝 원 이동: 이동 벡터를 r*0.4 이하로 잘게 나눠 매 스텝 push-out (터널링·파고들기 0)
function moveCircle(x, z, dx, dz, r) {
  if (r === undefined) r = PLAYER_R;
  const dist = Math.hypot(dx, dz);
  if (dist < 1e-9) { const q = resolveCircle(x, z, r); return { x: q.x, z: q.z, moved: 0 }; }
  const maxStep = Math.max(0.02, r * 0.4);
  const n = Math.max(1, Math.ceil(dist / maxStep));
  const sx = dx / n, sz = dz / n;
  for (let i = 0; i < n; i++) {
    x += sx; z += sz;
    const q = resolveCircle(x, z, r);
    x = q.x; z = q.z;
  }
  return { x: x, z: z, moved: dist };
}
// 걸어 다닐 수 있는 영역 (점 판정) — COLLIDERS 단일 원본
function walkable(x, z) { return !pointBlocked(x, z); }
// v5.2: 직접 상호작용 거리 (좌석 서빙 지점 · 손님 · 트레이 · 키오스크) — 이 안에 들어가야 컨텍스트 버튼이 뜬다
const INTERACT_R = 1.28;
// 도면 기준 주석: 조리실/음료판매대/시간계산 부스는 obstacleRects로 막혀 있음
const SEAT_TOTAL = 24;
const SEAT_Y = 0.02; // R6 안좌 시 앉는 높이 보정

/* =========================================================
   렌더러 · 카메라 · 씬
   ========================================================= */
/* =========================================================
   렌더러 · 카메라 · 씬 (WebGL/오디오가 실패해도 게임 시작이 죽지 않는 방어 부트)
   ========================================================= */
let bootErrors = [];
function showErr(msg) {
  try {
    let el = document.getElementById('err-banner');
    if (!el) {
      el = document.createElement('div');
      el.id = 'err-banner';
      el.style.cssText = 'position:fixed;left:8px;right:8px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:99999;background:rgba(60,8,16,.94);color:#ffd9dd;border:1px solid #ff4d5e;border-radius:12px;padding:8px 12px;font:12px/1.4 sans-serif;pointer-events:none;display:none;';
      document.body.appendChild(el);
    }
    el.textContent = '⚠ ' + msg;
    el.style.display = 'block';
    clearTimeout(showErr._t);
    showErr._t = setTimeout(function () { if (el) el.style.display = 'none'; }, 7000);
  } catch (e) {}
}
window.addEventListener('error', function (ev) {
  try { bootErrors.push(String((ev && ev.message) || 'error')); showErr('오류: ' + ((ev && ev.message) || 'unknown')); } catch (e) {}
});
window.addEventListener('unhandledrejection', function (ev) {
  try { console.warn('[pcbang] unhandled rejection'); } catch (e) {}
});

/* ---------------------------------------------------------
   렌더링 모드 상태 (v3): WebGL(정상) → 실패하면 Canvas2D 폴백
   --------------------------------------------------------- */
let canvasEl = $('gl');
let renderer = null;
let glOK = false;
let glFailDetail = '';
let ctxLostFlag = false;
let glReason = '';
let renderBroken = false;
const R2D = {
  active: false, cv: null, ctx: null, dpr: 1, w: 0, h: 0,
  staticCv: null, frontCv: null, sctx: null, fctx: null,
  staticKey: '', drawErr: 0
};

function freshGlCanvas() {
  const stage = $('stage');
  const old = document.getElementById('gl');
  const c = document.createElement('canvas');
  c.id = 'gl';
  if (old && old.parentNode) old.parentNode.replaceChild(c, old);
  else if (stage) stage.insertBefore(c, stage.firstChild);
  return c;
}

function initRenderer() {
  if (THREE_IS_SHIM || typeof T.WebGLRenderer !== 'function') { glFailDetail = 'THREE stub (no WebGLRenderer)'; return null; }
  const tries = [
    // 1) 기존 캔버스 + 고성능
    function () { return new T.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: false, powerPreference: 'high-performance', depth: true, stencil: false, failIfMajorPerformanceCaveat: false }); },
    // 2) 새 캔버스 + 기본 옵션(안티앨리어스 끔)
    function () { canvasEl = freshGlCanvas(); return new T.WebGLRenderer({ canvas: canvasEl, antialias: false, alpha: false, powerPreference: 'default', depth: true, stencil: false, failIfMajorPerformanceCaveat: false }); },
    // 3) 새 캔버스 + 알파/보존 버퍼
    function () { canvasEl = freshGlCanvas(); return new T.WebGLRenderer({ canvas: canvasEl, antialias: false, alpha: true, depth: true, stencil: false, preserveDrawingBuffer: true, failIfMajorPerformanceCaveat: false }); },
    // 4) 컨텍스트를 직접 만들어 넘김 (webgl2 → webgl → experimental-webgl)
    function () {
      canvasEl = freshGlCanvas();
      const attrs = { alpha: false, antialias: false, depth: true, stencil: false, preserveDrawingBuffer: false, powerPreference: 'default', failIfMajorPerformanceCaveat: false };
      let gl = null;
      const names = ['webgl2', 'webgl', 'experimental-webgl'];
      for (let i = 0; i < names.length && !gl; i++) {
        try { gl = canvasEl.getContext(names[i], attrs); } catch (e) { glFailDetail += ' ' + names[i] + ':err'; }
      }
      if (!gl) { glFailDetail += ' manual:none'; return null; }
      return new T.WebGLRenderer({ canvas: canvasEl, context: gl, antialias: false, alpha: false });
    },
    // 5) three가 자체 캔버스를 만들게 하고 DOM에 입양
    function () {
      const r = new T.WebGLRenderer({ antialias: false, alpha: false });
      const old = document.getElementById('gl');
      const dom = r.domElement;
      dom.id = 'gl';
      if (old && old.parentNode) old.parentNode.replaceChild(dom, old);
      canvasEl = dom;
      return r;
    }
  ];
  for (let i = 0; i < tries.length; i++) {
    try {
      const cv = i === 0 ? canvasEl : null;
      if (cv) { try { cv.addEventListener('webglcontextcreationerror', function (ev) { glFailDetail += ' gce:' + (((ev && ev.statusMessage) || '') + '').slice(0, 80); }, false); } catch (e) {} }
      const r = tries[i]();
      if (r && r.domElement) {
        const g = typeof r.getContext === 'function' ? r.getContext() : null;
        if (g || i === 4) { renderer = r; glOK = true; return r; }
      }
    } catch (e) {
      glFailDetail += ' t' + i + ':' + (e && e.message ? String(e.message).slice(0, 80) : String(e)).slice(0, 80);
    }
  }
  return null;
}
initRenderer();
if (renderer) {
  try { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); } catch (e) {}
  try { renderer.outputEncoding = T.sRGBEncoding; } catch (e) {}
  try { renderer.setClearColor(0x05060f, 1); } catch (e) {}
  try {
    canvasEl.style.width = '100%'; canvasEl.style.height = '100%'; canvasEl.style.display = 'block';
    canvasEl.addEventListener('webglcontextlost', function (ev) {
      try { ev.preventDefault(); } catch (e) {}
      ctxLostFlag = true;
      use2D('CTX_LOST');
    }, false);
    canvasEl.addEventListener('webglcontextrestored', function () { ctxLostFlag = false; }, false);
  } catch (e) {}
}

/* ---------------------------------------------------------
   Canvas2D 폴백 모드 전환 + 1줄 진단 배지
   --------------------------------------------------------- */
function showDiag(reason) {
  try {
    let el = document.getElementById('diag-badge');
    if (!el) { el = document.createElement('div'); el.id = 'diag-badge'; document.body.appendChild(el); }
    el.textContent = '2D 모드 · ' + String(reason || 'NO_WEBGL').slice(0, 64);
    el.classList.remove('hidden');
  } catch (e) {}
}
function hideDiag() {
  try { const el = document.getElementById('diag-badge'); if (el) el.classList.add('hidden'); } catch (e) {}
}
function resize2D() {
  if (!R2D.active || !R2D.cv) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  R2D.w = w; R2D.h = h; R2D.dpr = dpr;
  const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
  if (R2D.cv.width !== pw) R2D.cv.width = pw;
  if (R2D.cv.height !== ph) R2D.cv.height = ph;
  R2D.staticKey = '';
}
function use2D(reason) {
  glReason = String(reason || 'NO_WEBGL');
  if (R2D.active) { showDiag(glReason); return; }
  R2D.active = true;
  try { bootErrors.push('2D:' + glReason); } catch (e) {}
  try { const g = document.getElementById('gl'); if (g) g.style.display = 'none'; } catch (e) {}
  try {
    const c = document.getElementById('gl2d');
    if (c) { c.classList.remove('hidden'); c.style.display = 'block'; R2D.cv = c; R2D.ctx = c.getContext('2d'); }
  } catch (e) {}
  R2D.staticKey = '';
  resize2D();
  showDiag(glReason);
}
if (!renderer) use2D(THREE_IS_SHIM ? 'NO_THREE' : 'NO_WEBGL');

const scene = new T.Scene();
scene.background = new T.Color(0x05060f);
scene.fog = new T.Fog(0x05060f, 36, 92);   // v5: 전체 보기 거리(≈40)에서도 도면이 또렷하게 보이도록 안개 범위 확장

const camera = new T.PerspectiveCamera(44, 1, 0.1, 170);
const cam = {
  y: 0.6, tx: 0.3, tz: 4.4, dist: 16,
  baseElev: 52 * DEG,
  mode: 'follow',            // follow | overview
  ovDist: 27, followDist: 16,
  manual: false,             // 사용자가 드래그로 팬한 상태(이동 명령 시 추적 복귀)
  ovTz: 1.35, ovTx: 0
};
const camTarget = new T.Vector3(cam.tx, cam.y, cam.tz);
function updateCamera() {
  const el = cam.baseElev;
  const y = Math.sin(el) * cam.dist;
  const h = Math.cos(el) * cam.dist;
  camera.position.set(cam.tx, cam.y + y, cam.tz + h);
  camTarget.set(cam.tx, cam.y, cam.tz);
  camera.lookAt(camTarget);
  updateViewInfo();
}

/* ---------------------------------------------------------
   v4: 순수 수학 카메라 투영 (Canvas2D 폴백 렌더러 · 버블 정렬 공용)
   — THREE 카메라와 같은 위치/시선/원근을 그대로 계산합니다.
   --------------------------------------------------------- */
const _view = {
  ex: 0, ey: 18, ez: 12, fx: 0, fy: -0.84, fz: -0.54, rx: 1, ry: 0, rz: 0, ux: 0, uy: 0.54, uz: -0.84,
  tanV: 0.404, tanH: 0.19, w: 390, h: 844, aspect: 0.46, key: ''
};
function updateViewInfo() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  const el = cam.baseElev;
  const vh = Math.sin(el) * cam.dist, hh = Math.cos(el) * cam.dist;
  const ex = cam.tx, ey = cam.y + vh, ez = cam.tz + hh;
  let fx = cam.tx - ex, fy = cam.y - ey, fz = cam.tz - ez;
  const fl = Math.sqrt(fx * fx + fy * fy + fz * fz) || 1; fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, ry = 0, rz = fx;
  const rl = Math.sqrt(rx * rx + rz * rz) || 1; rx /= rl; rz /= rl;
  const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;
  const fov = (camera && camera.fov) ? camera.fov : 44;
  const tanV = Math.tan(fov * DEG / 2);
  const aspect = w / h;
  const v = _view;
  v.ex = ex; v.ey = ey; v.ez = ez; v.fx = fx; v.fy = fy; v.fz = fz;
  v.rx = rx; v.ry = ry; v.rz = rz; v.ux = ux; v.uy = uy; v.uz = uz;
  v.tanV = tanV; v.tanH = tanV * aspect; v.w = w; v.h = h; v.aspect = aspect;
  v.key = w + 'x' + h + '|' + ex.toFixed(3) + ',' + ey.toFixed(3) + ',' + ez.toFixed(3) + '|' + fx.toFixed(4) + ',' + fy.toFixed(4) + ',' + fz.toFixed(4) + '|' + aspect.toFixed(4);
}
function proj3(x, y, z) {
  const v = _view;
  const dx = x - v.ex, dy = y - v.ey, dz = z - v.ez;
  const zc = dx * v.fx + dy * v.fy + dz * v.fz;
  const xc = dx * v.rx + dy * v.ry + dz * v.rz;
  const yc = dx * v.ux + dy * v.uy + dz * v.uz;
  const d = zc > 0.05 ? zc : 0.05;
  const nx = xc / (d * v.tanH);
  const ny = yc / (d * v.tanV);
  return { x: (nx * 0.5 + 0.5) * v.w, y: (-ny * 0.5 + 0.5) * v.h, d: zc, k: (v.h * 0.5) / (d * v.tanV) };
}
/* 월드 좌표 → 화면 픽셀 (3D 모드: THREE 카메라 / 2D 모드: 자체 투영) */
function projectWorldToScreen(x, y, z) {
  if (R2D.active) {
    const p = proj3(x, y, z);
    return { x: p.x, y: p.y, ok: p.d > 0.1 };
  }
  _pv.set(x, y, z);
  _pv.project(camera);
  const behind = _pv.z > 1 || _pv.z < -1;
  return { x: (_pv.x * 0.5 + 0.5) * window.innerWidth, y: (-_pv.y * 0.5 + 0.5) * window.innerHeight, ok: !behind };
}
function computeCamDists() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  camera.aspect = w / Math.max(1, h);
  try { camera.updateProjectionMatrix(); } catch (e) {}
  const halfV = Math.tan((camera.fov * DEG) / 2), halfH = halfV * camera.aspect;
  const el = cam.baseElev;
  const roomW = L.halfW * 2 + 0.4;
  const roomDepth = (L.zNear - L.zFar) * Math.sin(el) + 3.2 * Math.cos(el);
  // v5: 전체 보기 — 24석 도면 + 로비까지 HUD·조이스틱 사이에 들어오게 여유 마진
  const ov = Math.max((roomW / 2 + 0.1) / halfH, (roomDepth / 2 + 0.25) / halfV) * 1.16;
  cam.ovDist = ov;
  // 추적 모드: 화면 폭 약 5.7유닛(좌석 3열 정도)이 시원하게 보이도록
  const want = 2.85 / halfH;
  cam.followDist = Math.min(ov, Math.max(want, ov * 0.5));
}
function fitCamera() {
  const w = window.innerWidth, h = window.innerHeight;
  try { if (renderer) renderer.setSize(w, h, false); } catch (e) {}
  try { if (R2D.active) resize2D(); } catch (e) {}
  computeCamDists();
  if (typeof S !== 'undefined' && S && S.mode === 'title') { cam.tx = 0; cam.tz = cam.ovTz; cam.dist = cam.ovDist; }
  else if (typeof S !== 'undefined' && S && S.mode === 'playing') {
    if (cam.mode === 'overview') { cam.tx = 0; cam.tz = cam.ovTz; cam.dist = cam.ovDist; }
    else if (cam.dist > cam.ovDist || cam.dist < cam.followDist * 0.5) cam.dist = cam.followDist;
  } else {
    cam.tx = 0; cam.tz = cam.ovTz; cam.dist = cam.ovDist;
  }
  updateCamera();
}
function setViewMode(mode) {
  cam.mode = (mode === 'overview') ? 'overview' : 'follow';
  cam.manual = false;
  if (cam.mode === 'overview') { cam.tx = 0; cam.tz = cam.ovTz; cam.dist = cam.ovDist; }
  else cam.dist = cam.followDist;
  updateCamera();
  const btn = $('btn-view');
  if (btn) {
    const ico = btn.querySelector('.sb-ico'), tx = btn.querySelector('.sb-txt');
    if (ico) ico.textContent = cam.mode === 'overview' ? '🎯' : '🗺️';
    if (tx) tx.textContent = cam.mode === 'overview' ? '추적' : '전체';
    btn.classList.toggle('on', cam.mode === 'overview');
  }
  try { Sound.ui(); } catch (e) {}
  toast(cam.mode === 'overview' ? '🗺️ 전체 보기 — 24석 손도면 매장 한눈에!' : '🎯 알바생 추적 카메라!', '', 1000);
}
function updateCameraFollow(dt) {
  if (S.mode === 'title') { cam.tx = 0; cam.tz = cam.ovTz; cam.dist = cam.ovDist; updateCamera(); return; }
  if (S.mode !== 'playing') return;
  let dx = 0, dz = 0, dd = 0;
  if (cam.mode === 'overview' || cam.manual) {
    dd = (cam.mode === 'overview' ? cam.ovDist : cam.followDist) - cam.dist;
    if (cam.mode === 'overview') { dx = cam.ovTx - cam.tx; dz = cam.ovTz - cam.tz; }
  } else {
    dd = cam.followDist - cam.dist;
    const wantX = clamp(alba.x * 0.9, -5.2, 5.2);
    const wantZ = clamp(alba.z - 1.6, -8.4, 8.8);
    dx = wantX - cam.tx; dz = wantZ - cam.tz;
  }
  const k = 1 - Math.exp(-dt * 4.2);
  if (dx || dz) { cam.tx += dx * k; cam.tz += dz * k; }
  cam.dist += dd * (1 - Math.exp(-dt * 5.0));
  updateCamera();
}
window.addEventListener('resize', fitCamera);
window.addEventListener('orientationchange', () => setTimeout(fitCamera, 120));

// 조명
const hemiLight = new T.HemisphereLight(0xc2d2ff, 0x3a2a66, 1.05);
scene.add(hemiLight);
const dirLight = new T.DirectionalLight(0xfff3e4, 0.95);
dirLight.position.set(4, 18, 10);
scene.add(dirLight);
const pinkFill = new T.PointLight(0xff3ea5, 0.6, 15, 2);
pinkFill.position.set(-2.5, 2.6, -3.8);
scene.add(pinkFill);
const cyanFill = new T.PointLight(0x35e7ff, 0.6, 15, 2);
cyanFill.position.set(2.6, 2.6, -3.8);
scene.add(cyanFill);

/* =========================================================
   캔버스 텍스처
   ========================================================= */
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function roundRectPath(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
}
function canvasTexture(w, h, draw, opts) {
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new T.CanvasTexture(c);
  t.encoding = T.sRGBEncoding;
  t.anisotropy = 4;
  if (opts && opts.repeat) {
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  return t;
}
function neonSignTexture(text, c1, c2, opts) {
  opts = opts || {};
  const W = 1024, H = opts.h || 224;
  return canvasTexture(W, H, (g) => {
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(10,7,24,0.94)';
    roundRectPath(g, 8, 8, W - 16, H - 16, 34); g.fill();
    g.lineWidth = 7; g.strokeStyle = c1; g.shadowColor = c1; g.shadowBlur = 22;
    roundRectPath(g, 10, 10, W - 20, H - 20, 32); g.stroke();
    g.shadowBlur = 0;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 ' + Math.floor(H * (opts.size || 0.5)) + 'px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif';
    g.shadowColor = c1; g.shadowBlur = 40; g.fillStyle = c1; g.fillText(text, W / 2, H / 2 + 6);
    g.shadowColor = c2; g.shadowBlur = 20; g.fillStyle = c2; g.fillText(text, W / 2, H / 2 + 6);
    g.shadowBlur = 0; g.globalAlpha = 0.94; g.fillStyle = '#ffffff'; g.fillText(text, W / 2, H / 2 + 6); g.globalAlpha = 1;
  });
}
function textPlateTexture(text, color, opts) {
  opts = opts || {};
  const W = opts.w || 256, H = opts.h || 256;
  return canvasTexture(W, H, (g) => {
    g.fillStyle = opts.bg || 'rgba(8,10,26,0.95)';
    roundRectPath(g, 4, 4, W - 8, H - 8, opts.r === undefined ? 30 : opts.r); g.fill();
    g.lineWidth = 6; g.strokeStyle = color; g.shadowColor = color; g.shadowBlur = 16;
    roundRectPath(g, 6, 6, W - 12, H - 12, (opts.r === undefined ? 30 : opts.r) - 2); g.stroke();
    g.shadowBlur = 14; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 ' + Math.floor(H * (opts.size || 0.56)) + 'px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif';
    g.fillStyle = color; g.fillText(text, W / 2, H / 2 + 4);
    g.shadowBlur = 0; g.globalAlpha = 0.9; g.fillStyle = '#fff'; g.fillText(text, W / 2, H / 2 + 4); g.globalAlpha = 1;
  });
}
function floorTexture(rx, ry) {
  return canvasTexture(128, 128, (g) => {
    g.fillStyle = '#070a1c'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#0b1230'; g.fillRect(6, 6, 116, 116);
    g.strokeStyle = '#1a2c5a'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 125, 125);
    g.fillStyle = 'rgba(53,231,255,0.26)'; g.fillRect(60, 3, 8, 8); g.fillRect(3, 60, 8, 8);
  }, { repeat: [rx || 7, ry || 12] });
}
function kitchenFloorTexture(rx, ry) {
  // v5.1: 조리실 입장 가능 구역 바닥 타일 (홀 바닥보다 밝은 스틸-블루 타일 → 열린 통로가 한눈에 보임)
  return canvasTexture(128, 128, function (g) {
    g.fillStyle = '#0a1630'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#17305a'; g.fillRect(5, 5, 118, 118);
    g.strokeStyle = '#3568b0'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 125, 125);
    g.fillStyle = 'rgba(53,231,255,0.26)'; g.fillRect(9, 60, 7, 8); g.fillRect(60, 9, 8, 7);
    g.fillStyle = 'rgba(255,255,255,0.055)'; g.fillRect(24, 24, 80, 80);
  }, { repeat: [rx || 3, ry || 4] });
}
function monitorTexture(variant) {
  return canvasTexture(512, 256, (g, W, H) => {
    g.fillStyle = '#070b1e'; g.fillRect(0, 0, W, H);
    if (variant === 0) { // 배틀로얄
      const gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, '#2b1a6b'); gr.addColorStop(0.55, '#ff5e5e'); gr.addColorStop(1, '#ffb347');
      g.fillStyle = gr; g.fillRect(0, 14, W, H - 14);
      g.fillStyle = '#1e2a55';
      [[40, 160, 90, 82], [190, 126, 70, 116], [330, 168, 120, 74]].forEach(b => g.fillRect(b[0], b[1], b[2], b[3]));
      g.fillStyle = '#ffe14d'; g.fillRect(240, 104, 12, 28); g.fillRect(232, 112, 28, 12);
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(256, 130, 20, 0, 7); g.stroke();
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(12, 12, 150, 24); g.fillRect(W - 150, 12, 138, 30);
      g.fillStyle = '#ffffff'; g.font = '900 20px "Black Han Sans", sans-serif'; g.fillText('RAMEN ROYALE', 18, 31);
      g.fillStyle = '#3dffa2'; g.fillRect(W - 146, 40, 120, 10);
    } else if (variant === 1) { // 판타지 AOS
      const gr = g.createLinearGradient(0, 0, W, H);
      gr.addColorStop(0, '#083b2e'); gr.addColorStop(0.5, '#0f7a52'); gr.addColorStop(1, '#0a2a4a');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(30, 214); g.lineTo(190, 138); g.lineTo(330, 170); g.lineTo(490, 54); g.stroke();
      ['#ff3ea5', '#35e7ff', '#ffe14d', '#3dffa2', '#ff7a3d'].forEach((c, i) => {
        const x = 70 + i * 88, y = 170 - (i % 2) * 62;
        g.fillStyle = c; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill();
        g.fillStyle = '#000'; g.fillRect(x - 22, y - 36, 44, 8);
        g.fillStyle = i % 2 ? '#3dffa2' : '#ff4d5e'; g.fillRect(x - 22, y - 36, 22 + (i * 5) % 22, 8);
      });
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, H - 34, W, 34);
      g.fillStyle = '#ffe14d'; g.font = '900 20px "Black Han Sans", sans-serif'; g.fillText('냥이 LOL · 5vs5', 14, H - 11);
      g.fillStyle = '#35e7ff'; g.fillRect(W - 150, H - 24, 130, 12);
    } else if (variant === 2) { // 블록 크래프트
      g.fillStyle = '#58b5ff'; g.fillRect(0, 0, W, 150);
      g.fillStyle = '#7ad04a'; g.fillRect(0, 140, W, 116);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
        if ((i * 7 + j * 3) % 3 === 0) { g.fillStyle = '#5a8f3a'; g.fillRect(i * 64, 140 + j * 36, 64, 36); }
      }
      g.fillStyle = '#f2e7c9'; g.fillRect(120, 106, 64, 64); g.fillStyle = '#b3541e'; g.fillRect(140, 126, 24, 24);
      g.fillStyle = '#ffd23f'; g.fillRect(300, 90, 48, 48);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, 30);
      g.fillStyle = '#fff'; g.font = '900 19px "Black Han Sans", sans-serif'; g.fillText('쿠키 크래프트', 14, 23);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(W / 2 - 110, H - 44, 220, 30);
      for (let i = 0; i < 5; i++) { g.fillStyle = ['#ff3ea5', '#35e7ff', '#ffe14d', '#3dffa2', '#a06bff'][i]; g.fillRect(W / 2 - 104 + i * 42, H - 38, 30, 18); }
    } else { // 네온 FPS
      g.fillStyle = '#0b0d24'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#35e7ff'; g.lineWidth = 2;
      for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 76 + i * 19); g.lineTo(W, 76 + i * 19); g.stroke(); }
      g.strokeStyle = '#ff3ea5'; g.beginPath(); g.moveTo(W / 2, 62); g.lineTo(40, H); g.moveTo(W / 2, 62); g.lineTo(W - 40, H); g.stroke();
      g.strokeStyle = '#ffe14d'; g.lineWidth = 5; g.beginPath(); g.moveTo(80, 184); g.lineTo(240, 104); g.moveTo(430, 176); g.lineTo(310, 122); g.stroke();
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(256, 128, 26, 0, 7); g.moveTo(256, 92); g.lineTo(256, 116); g.moveTo(256, 140); g.lineTo(256, 164); g.moveTo(220, 128); g.lineTo(244, 128); g.moveTo(268, 128); g.lineTo(292, 128); g.stroke();
      g.fillStyle = '#ff4d5e'; g.font = '900 22px "Black Han Sans", sans-serif'; g.fillText('HEADSHOT!', 16, 34);
      g.fillStyle = '#35e7ff'; g.fillRect(16, H - 30, 180, 12);
    }
    // 스캔라인
    g.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2);
  });
}
function glassDoorLabelTexture(text) {
  return canvasTexture(512, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 150px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif';
    g.fillStyle = '#35e7ff'; g.shadowColor = '#35e7ff'; g.shadowBlur = 26; g.fillText(text, W / 2, 190);
    g.shadowColor = '#ff3ea5'; g.fillStyle = '#ff9ed4'; g.shadowBlur = 16; g.fillText(text, W / 2, 350);
    g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.9)'; g.font = '900 70px "Jua", sans-serif'; g.fillText('24H', W / 2, 350);
  });
}
function clockNeonTexture() {
  return canvasTexture(512, 220, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(10,7,24,.94)'; roundRectPath(g, 6, 6, W - 12, H - 12, 30); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#ff3ea5'; g.shadowColor = '#ff3ea5'; g.shadowBlur = 18; roundRectPath(g, 8, 8, W - 16, H - 16, 28); g.stroke();
    g.shadowBlur = 16; g.fillStyle = '#ff8ccb'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 118px "Black Han Sans", "Jua", sans-serif'; g.fillText('22:00', W / 2, H / 2 - 10);
    g.font = '700 40px "Jua", "Noto Sans CJK KR", sans-serif'; g.fillStyle = '#ffe14d'; g.fillText('CUT · 성인만', W / 2, H - 42);
  });
}

/* =========================================================
   3D 월드 구성
   ========================================================= */
const W = {
  rgbMats: [],     // RGB 사이클 머티리얼 {mat, phase, kind}
  neonMats: [],    // 깜빡임용
  steamPuffs: [],  // {points, vel, life, active, getPos}
  seats: [],
  burners: [],
  trayDish: [null, null, null],
  hitTargets: [],  // 레이캐스트 대상
  demoGuests: []
};

function lambert(color, opts) {
  opts = opts || {};
  const m = new T.MeshLambertMaterial({ color: color });
  if (opts.emissive !== undefined) { m.emissive = new T.Color(opts.emissive); m.emissiveIntensity = opts.ei === undefined ? 1 : opts.ei; }
  if (opts.opacity !== undefined) { m.transparent = true; m.opacity = opts.opacity; }
  return m;
}
function basic(color, opts) {
  opts = opts || {};
  const m = new T.MeshBasicMaterial({ color: color });
  if (opts.opacity !== undefined) { m.transparent = true; m.opacity = opts.opacity; }
  if (opts.side) m.side = opts.side;
  return m;
}
function addBox(parent, w, h, d, color, x, y, z, opts) {
  opts = opts || {};
  let mat;
  if (opts.basic) mat = basic(color, opts);
  else mat = lambert(color, { emissive: opts.emissive !== undefined ? opts.emissive : (opts.glow ? color : undefined), ei: opts.ei, opacity: opts.opacity });
  if (opts.visibleMat === false) mat.visible = false;
  const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rx) m.rotation.x = opts.rx;
  if (opts.rz) m.rotation.z = opts.rz;
  parent.add(m);
  return m;
}
function addCyl(parent, rt, rb, h, color, x, y, z, opts) {
  opts = opts || {};
  let mat;
  if (opts.basic) mat = basic(color, opts);
  else mat = lambert(color, { emissive: opts.emissive !== undefined ? opts.emissive : (opts.glow ? color : undefined), ei: opts.ei, opacity: opts.opacity });
  const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, opts.seg || 14), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
function addPlane(parent, w, h, mat, x, y, z, opts) {
  opts = opts || {};
  const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z);
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rx) m.rotation.x = opts.rx;
  parent.add(m);
  return m;
}
function addHitbox(parent, w, h, d, x, y, z, data) {
  const mat = new T.MeshBasicMaterial();
  mat.visible = false;
  const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.userData.interact = data;
  parent.add(m);
  W.hitTargets.push(m);
  return m;
}

/* ---- v4: 공유 지오메트리/머티리얼 + 인스턴싱(20석 성능 안전) ---- */
const GEO = {};
const MAT = {};
const INST = {};
function sharedGeo(kind, a, b, c) {
  const k = kind + '|' + a + '|' + b + '|' + c;
  if (!GEO[k]) {
    if (kind === 'box') GEO[k] = new T.BoxGeometry(a, b, c);
    else if (kind === 'cyl') GEO[k] = new T.CylinderGeometry(a, b, c, 12);
    else if (kind === 'plane') GEO[k] = new T.PlaneGeometry(a, b);
    else if (kind === 'cir') GEO[k] = new T.CircleGeometry(a, b);
  }
  return GEO[k];
}
function sharedMat(key, color, opts) { if (!MAT[key]) MAT[key] = lambert(color, opts); return MAT[key]; }
function instAdd(key, geo, mat, x, y, z, opts) {
  if (!INST[key]) INST[key] = { geo: geo, mat: mat, list: [] };
  opts = opts || {};
  INST[key].list.push({ x: x, y: y, z: z, rx: opts.rx || 0, ry: opts.ry || 0, rz: opts.rz || 0 });
}
function flushInstances() {
  if (typeof T.InstancedMesh !== 'function' || typeof T.Object3D !== 'function') return;
  Object.keys(INST).forEach(function (key) {
    const it = INST[key];
    try {
      const im = new T.InstancedMesh(it.geo, it.mat, it.list.length);
      const dummy = new T.Object3D();
      for (let i = 0; i < it.list.length; i++) {
        const q = it.list[i];
        dummy.position.set(q.x, q.y, q.z);
        dummy.rotation.set(q.rx, q.ry, q.rz);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      }
      try { im.instanceMatrix.needsUpdate = true; } catch (e) {}
      im.castShadow = true; im.receiveShadow = false; im.frustumCulled = false;
      scene.add(im);
    } catch (e) {
      for (let i = 0; i < it.list.length; i++) {
        const q = it.list[i];
        try { const m = new T.Mesh(it.geo, it.mat); m.position.set(q.x, q.y, q.z); m.rotation.set(q.rx, q.ry, q.rz); scene.add(m); } catch (e2) {}
      }
    }
  });
  Object.keys(INST).forEach(function (k) { delete INST[k]; });
}

function buildRoom() {
  const HW = L.halfW;
  // ---- 바닥 ① 메인 홀 (위쪽 전체) + ② 로비 (하단 왼쪽, L자) ----
  let floorMain;
  try {
    floorMain = new T.MeshStandardMaterial({ map: floorTexture(7, 9), color: 0x8f90b4, roughness: 0.9, metalness: 0.0 });
    const ptF = procTextureSet('tile', 256, 5, 10, 2.6);
    floorMain.normalMap = ptF.normal;
    floorMain.normalScale = new T.Vector2(1.15, 1.15);
    floorMain.roughnessMap = ptF.rough;
  } catch (e) { floorMain = new T.MeshLambertMaterial({ map: floorTexture(7, 9), color: 0xffffff }); }
  const mainLen = L.lWallZ - L.zFar;
  const floor1 = addPlane(scene, HW * 2 + 0.12, mainLen + 0.1, floorMain, 0, 0, (L.zFar + L.lWallZ) / 2, { rx: -Math.PI / 2 });
  floor1.receiveShadow = true;
  const lobW = (L.lWallX) - (-HW), lobD = L.zNear - L.lWallZ;
  let floorLob;
  try { floorLob = new T.MeshLambertMaterial({ map: floorTexture(4, 3), color: 0xb9b6d8 }); } catch (e) { floorLob = lambert(0x1a2350); }
  const floor2 = addPlane(scene, lobW + 0.1, lobD + 0.08, floorLob, (-HW + L.lWallX) / 2, 0, (L.lWallZ + L.zNear) / 2, { rx: -Math.PI / 2 });
  floor2.receiveShadow = true;

  // 행 뒤 통로 네온 가이드 라인 (도면의 각 행 아래)
  AISLES.forEach(function (a, r) {
    const zl = (a.z0 + a.z1) / 2;
    const x0 = a.full ? -5.66 : -0.4, x1 = 5.66;
    addBox(scene, x1 - x0, 0.016, 0.05, r % 2 ? 0x35e7ff : 0xff3ea5, (x0 + x1) / 2, 0.009, zl, { basic: true, opacity: 0.22 });
  });
  // v5.1: 세로 통로 3곳(A↔B · B↔C · C↔D) 경계 가이드 — 넓게 뚫린 세로 통로를 바닥에 표시
  L.colAisles.forEach(function (ca, ci) {
    const zl = ca.z1 - ca.z0, cz = (ca.z0 + ca.z1) / 2;
    addBox(scene, 0.05, 0.016, zl, 0x35e7ff, ca.x0, 0.009, cz, { basic: true, opacity: 0.26 });
    addBox(scene, 0.05, 0.016, zl, 0x35e7ff, ca.x1, 0.009, cz, { basic: true, opacity: 0.26 });
    addBox(scene, ca.x1 - ca.x0, 0.016, 0.04, ci === 1 ? 0xff3ea5 : 0x3dffa2, (ca.x0 + ca.x1) / 2, 0.009, ca.z0 + 0.08, { basic: true, opacity: 0.28 });
  });

  // ---- 뒷벽 (도면 위쪽 벽) ----
  const backWall = addBox(scene, HW * 2 + 0.24, 3.3, 0.26, 0x120e2c, 0, 1.65, L.backZ);
  upgradeToStandard(backWall, 'brick', 4, 1.5, 3.0, 1.0, 0.0, 1.25);
  try { backWall.material.color.setHex(0x0c0a22); } catch (e) {}
  backWall.receiveShadow = true;
  addBox(scene, HW * 2 - 0.6, 0.055, 0.04, 0xff3ea5, 0, 0.16, L.backZ + 0.14, { basic: true, opacity: 0.9 });
  addBox(scene, 0.05, 2.7, 0.04, 0x35e7ff, -HW + 0.35, 1.45, L.backZ + 0.14, { basic: true, opacity: 0.75 });
  addBox(scene, 0.05, 2.7, 0.04, 0x35e7ff, HW - 0.35, 1.45, L.backZ + 0.14, { basic: true, opacity: 0.75 });
  for (let i = 0; i < 11; i++) addBox(scene, 0.03, 2.7, 0.03, 0x221c4c, -4.9 + i * 0.98, 1.5, L.backZ + 0.14, { basic: true, opacity: 0.7 });
  const backSignMat = new T.MeshBasicMaterial({ map: neonSignTexture('GAME ZONE · 1~24', '#35e7ff', '#b9f4ff', { size: 0.42 }), transparent: true });
  addPlane(scene, 4.6, 0.6, backSignMat, 0, 2.68, L.backZ + 0.145);
  W.neonMats.push({ mat: backSignMat, phase: 0.4 });
  const posterA = new T.MeshBasicMaterial({ map: textPlateTexture('1시간 1,500', '#ffe14d', { w: 384, h: 144, size: 0.36, r: 22 }), transparent: true });
  addPlane(scene, 1.25, 0.47, posterA, -3.4, 1.55, L.backZ + 0.145);
  const posterB = new T.MeshBasicMaterial({ map: textPlateTexture('3시간 4,500', '#3dffa2', { w: 384, h: 144, size: 0.36, r: 22 }), transparent: true });
  addPlane(scene, 1.25, 0.47, posterB, 3.4, 1.55, L.backZ + 0.145);

  // ---- 낮은 벽: 왼쪽 벽 · 오른쪽 벽 · L자 벽(가로 + 세로) ----
  const zcMain = (L.zFar + L.lWallZ) / 2, lenMain = L.lWallZ - L.zFar;
  addBox(scene, 0.22, 0.8, L.zNear - L.zFar, 0x100d24, -HW - 0.05, 0.4, (L.zFar + L.zNear) / 2);
  addBox(scene, 0.06, 0.05, L.zNear - L.zFar, 0xff3ea5, -HW + 0.08, 0.82, (L.zFar + L.zNear) / 2, { basic: true, opacity: 0.85 });
  addBox(scene, 0.22, 0.8, lenMain, 0x100d24, HW + 0.05, 0.4, zcMain);
  addBox(scene, 0.06, 0.05, lenMain, 0x35e7ff, HW - 0.08, 0.82, zcMain, { basic: true, opacity: 0.85 });
  // L자 벽 가로 (오른쪽 컴퓨터 존 아래 경계): x = lWallX .. HW, z = lWallZ
  const lwW = HW - L.lWallX;
  addBox(scene, lwW, 0.8, 0.22, 0x100d24, (L.lWallX + HW) / 2, 0.4, L.lWallZ + 0.06);
  addBox(scene, lwW - 0.2, 0.05, 0.06, 0x35e7ff, (L.lWallX + HW) / 2, 0.82, L.lWallZ - 0.05, { basic: true, opacity: 0.85 });
  // L자 벽 세로 (조리실 홀 오른쪽 → 로비 오른쪽 경계) — v6.0: 🚬 흡연실 복도 문 개구부(z 7.45~9.05) 남기고 2분할!
  const _smDoor0 = L.smoke.doorZ0, _smDoor1 = L.smoke.doorZ1;
  const _lvN = _smDoor0 - L.lWallZ, _lvS = L.zNear - _smDoor1;
  addBox(scene, 0.22, 0.8, _lvN, 0x100d24, L.lWallX, 0.4, (L.lWallZ + _smDoor0) / 2);
  addBox(scene, 0.06, 0.05, Math.max(0.05, _lvN - 0.2), 0x35e7ff, L.lWallX - 0.05, 0.82, (L.lWallZ + _smDoor0) / 2, { basic: true, opacity: 0.85 });
  addBox(scene, 0.22, 0.8, _lvS, 0x100d24, L.lWallX, 0.4, (_smDoor1 + L.zNear) / 2);
  addBox(scene, 0.06, 0.05, Math.max(0.05, _lvS - 0.2), 0x35e7ff, L.lWallX - 0.05, 0.82, (_smDoor1 + L.zNear) / 2, { basic: true, opacity: 0.85 });
  // 복도 입구 안내 간판 (희연실 가는 길 화살표)
  try {
    const wsmMat = new T.MeshBasicMaterial({ map: textPlateTexture('흡연실 →', '#ffb347', { w: 384, h: 128, size: 0.5, r: 24, bg: 'rgba(20,12,6,0.88)' }), transparent: true });
    addPlane(scene, 0.95, 0.32, wsmMat, L.lWallX - 0.14, 1.42, (_smDoor0 + _smDoor1) / 2, { ry: -Math.PI / 2 });
    W.neonMats.push({ mat: wsmMat, phase: 2.2 });
  } catch (e) {}

  // ---- 입구 (하단 왼쪽) + 전면 유리 슬라이딩 도어 ----
  const D = L.door, dz = L.doorZ;
  const dw = D.x1 - D.x0; // 2.03
  // 문틀
  addBox(scene, 0.1, 1.4, 0.16, 0x7f8fc0, D.x0, 0.7, dz);
  addBox(scene, 0.1, 1.4, 0.16, 0x7f8fc0, D.x1, 0.7, dz);
  addBox(scene, dw + 0.2, 0.1, 0.18, 0x7f8fc0, D.cx, 1.42, dz);
  // 유리 슬라이딩 도어 2짝
  const glassMat = new T.MeshLambertMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.26, emissive: 0x1b4f6a, emissiveIntensity: 0.7 });
  const gL = addBox(scene, dw / 2 - 0.06, 1.2, 0.05, 0xffffff, D.cx - dw / 4, 0.64, dz); gL.material = glassMat;
  const gR = addBox(scene, dw / 2 - 0.06, 1.2, 0.05, 0xffffff, D.cx + dw / 4, 0.64, dz); gR.material = glassMat;
  addBox(scene, 0.05, 0.38, 0.07, 0xffd23f, D.cx - 0.2, 0.64, dz + 0.05);
  addBox(scene, 0.05, 0.38, 0.07, 0xffd23f, D.cx + 0.2, 0.64, dz + 0.05);
  const doorLabelMat = new T.MeshBasicMaterial({ map: glassDoorLabelTexture('입구'), transparent: true, opacity: 0.62 });
  addPlane(scene, 0.72, 0.72, doorLabelMat, D.cx - dw / 4, 0.66, dz + 0.034);
  const openMat = new T.MeshBasicMaterial({ map: neonSignTexture('OPEN 24H', '#3dffa2', '#b6ffd8', { h: 160, size: 0.52 }), transparent: true });
  addPlane(scene, 1.05, 0.31, openMat, D.cx, 1.66, dz - 0.04);
  W.neonMats.push({ mat: openMat, phase: 2.1 });
  // 입구 매트
  addBox(scene, 1.7, 0.02, 0.62, 0x3a2a60, D.cx, 0.012, dz - 0.55);
  addBox(scene, 1.4, 0.024, 0.4, 0x5a3ea8, D.cx, 0.014, dz - 0.55, { basic: true, opacity: 0.6 });
  // 입구 ~ 시간계산 사이 낮은 유리 칸막이 (하단 벽 오른쪽 구간)
  const railW = L.lWallX - D.x1 - 0.05;
  addBox(scene, railW, 0.52, 0.14, 0x130f2a, (D.x1 + L.lWallX) / 2, 0.26, dz + 0.08);
  addBox(scene, railW - 0.2, 0.05, 0.06, 0xff3ea5, (D.x1 + L.lWallX) / 2, 0.55, dz + 0.02, { basic: true, opacity: 0.8 });
  try {
    W.tex2d = {
      backSign: backSignMat.map.image, posterA: posterA.map.image, posterB: posterB.map.image,
      doorLabel: doorLabelMat.map.image, open: openMat.map.image
    };
  } catch (e) {}
  // 문 탭 히트박스
  addHitbox(scene, dw + 0.2, 1.5, 0.5, D.cx, 0.72, dz - 0.05, { kind: 'door' });
}

/* ---- 조리실 (도면: 왼쪽 벽 세로 카운터 · 안쪽 화구/냄비 2개 · 홀 쪽 민원접수/주문 모니터) ---- */
/* ---- 조리실 (v5.1: 손도면대로 입장 가능 구역 오픈!) ----
   왼쪽 세로 = 조리대(가스레인지 4화구) · 가운데 = 입장 가능 구역(걸어 들어가는 열린 타일 바닥 통로) ·
   오른쪽 세로 = 모니터 카운터(위 민원접수 · 아래 주문 모니터) · 모니터 카운터 남쪽(z>4.46)은 출입구로 열림 */
function buildKitchen() {
  const K0 = L.kitchen, ST = L.stove, MC = L.monCounter, KW = L.kitchenWall;
  // ---- 조리실 바닥 타일 (입장 가능 구역 = 열린 바닥!) ----
  let kFloorMat;
  try { kFloorMat = new T.MeshLambertMaterial({ map: kitchenFloorTexture(3, 4), color: 0xd6e6ff }); }
  catch (e) { kFloorMat = lambert(0x1c3158); }
  const kFloor = addPlane(scene, K0.x1 - K0.x0, K0.z1 - K0.z0, kFloorMat, K0.cx, 0.014, K0.cz, { rx: -Math.PI / 2 });
  kFloor.receiveShadow = true;
  // 입장 가능 구역 바닥 경계 네온 (조리대 쪽 · 모니터 카운터 쪽 · 남쪽 출입구)
  addBox(scene, 0.055, 0.016, K0.z1 - K0.z0 - 0.18, 0x35e7ff, ST.x1 + 0.05, 0.03, K0.cz, { basic: true, opacity: 0.55 });
  addBox(scene, 0.055, 0.016, MC.z1 - MC.z0 - 0.1, 0x35e7ff, MC.x0 - 0.05, 0.03, MC.cz, { basic: true, opacity: 0.55 });
  addBox(scene, MC.x1 - MC.x0 + 0.08, 0.05, 0.055, 0x3dffa2, MC.cx, 0.03, L.entryOpen.z + 0.04, { basic: true, opacity: 0.75 });
  // 바닥 '입장 가능 구역' 표지 (남쪽 출입구 앞 바닥)
  const passMat = new T.MeshBasicMaterial({ map: textPlateTexture('입장 가능 구역', '#35e7ff', { w: 640, h: 160, size: 0.44, r: 28, bg: 'rgba(8,20,40,0.88)' }), transparent: true });
  addPlane(scene, 1.16, 0.29, passMat, -4.5, 0.026, 5.02, { rx: -Math.PI / 2 });
  W.neonMats.push({ mat: passMat, phase: 0.6 });
  W.tex2d.passage = passMat.map.image;

  // ---- 조리실 북쪽 낮은 벽 (통로가 북쪽으로 뚫고 나가지 않게) ----
  const kwW = KW.x1 - KW.x0, kwD = KW.z1 - KW.z0;
  const kwBody = addBox(scene, kwW, 0.95, kwD, 0x131c36, KW.cx, 0.475, (KW.z0 + KW.z1) / 2);
  upgradeToStandard(kwBody, 'brick', 2, 1, 1.6, 1.1, 0.0, 0.8);
  addBox(scene, kwW - 0.1, 0.05, 0.035, 0x35e7ff, KW.cx, 0.9, KW.z1 - 0.02, { basic: true, opacity: 0.75 });

  // ---- 왼쪽 세로 조리대 (가스레인지 4화구) ----
  const stW = ST.x1 - ST.x0, stD = ST.z1 - ST.z0;
  const stoveBody = addBox(scene, stW, 0.9, stD, 0x15203f, ST.cx, 0.45, ST.cz);
  const stoveTop = addBox(scene, stW + 0.05, 0.06, stD + 0.05, 0x3a4b70, ST.cx, 0.93, ST.cz);
  upgradeToStandard(stoveBody, 'brick', 2, 1, 2.2, 1.0, 0.0, 1.0);
  try { stoveBody.material.color.setHex(0x0f1830); } catch (e) {}
  upgradeToStandard(stoveTop, 'brushed', 2, 1, 2.0, 0.5, 0.2, 0.9);
  stoveTop.receiveShadow = true; stoveBody.castShadow = true;
  addBox(scene, 0.04, 0.05, stD - 0.3, 0xffd23f, ST.x1 + 0.03, 0.8, ST.cz, { basic: true, opacity: 0.9 });

  // 냄비 스택 + 컵라면 + 수저통 (조리대 위 양 끝)
  for (let i = 0; i < 4; i++) addCyl(scene, 0.115, 0.1, 0.08, 0xf0f0f0, ST.x0 + 0.13, 0.99 + i * 0.085, 5.74);
  for (let i = 0; i < 3; i++) addCyl(scene, 0.07, 0.055, 0.11, [0xff4d5e, 0xffd23f, 0xff8a00][i], ST.x0 + 0.12, 1.02, 1.32 + i * 0.17);
  addCyl(scene, 0.05, 0.05, 0.12, 0x9fb0d6, ST.x0 + 0.12, 1.02, 2.42);

  // 화구 4개 (도면: 조리대 왼쪽에 세로로 4개!)
  L.burners.forEach(function (bp, i) {
    addCyl(scene, 0.27, 0.27, 0.022, 0x0b0d16, bp.x, 0.97, bp.z);
    const ringMat = new T.MeshBasicMaterial({ color: 0x4a2410 });
    const ring = new T.Mesh(new T.TorusGeometry(0.215, 0.028, 8, 28), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.set(bp.x, 0.985, bp.z); scene.add(ring);
    const glowMat = new T.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.0, blending: T.AdditiveBlending, depthWrite: false });
    const glow = new T.Mesh(new T.CircleGeometry(0.3, 24), glowMat);
    glow.rotation.x = -Math.PI / 2; glow.position.set(bp.x, 0.988, bp.z); scene.add(glow);
    const pot = new T.Group(); pot.position.set(bp.x, 0.995, bp.z); scene.add(pot);
    addCyl(pot, 0.2, 0.185, 0.17, 0xc5cfdf, 0, 0.085, 0);
    addCyl(pot, 0.205, 0.205, 0.02, 0xe6edf7, 0, 0.175, 0);
    addBox(pot, 0.06, 0.035, 0.11, 0x8a94a8, -0.22, 0.13, 0);
    addBox(pot, 0.06, 0.035, 0.11, 0x8a94a8, 0.22, 0.13, 0);
    const N = 22;
    const geo = new T.BufferGeometry();
    const pos = new Float32Array(N * 3);
    const vel = [];
    for (let k = 0; k < N; k++) {
      pos[k * 3] = rnd(-0.14, 0.14); pos[k * 3 + 1] = rnd(0, 0.9); pos[k * 3 + 2] = rnd(-0.14, 0.14);
      vel.push({ x: rnd(-0.05, 0.05), y: rnd(0.28, 0.55), z: rnd(-0.05, 0.05), p: rnd(0, 1) });
    }
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    const pmat = new T.PointsMaterial({ color: 0xffffff, size: 0.085, transparent: true, opacity: 0.0, depthWrite: false, sizeAttenuation: true });
    const pts = new T.Points(geo, pmat);
    pts.position.set(bp.x, 1.14, bp.z); scene.add(pts);
    W.burners.push({ idx: i, x: bp.x, z: bp.z, ringMat, glowMat, pot, steam: pts, steamPos: pos, steamVel: vel, steamCount: N, cooking: null });
  });

  // ---- 오른쪽 세로 모니터 카운터 (남쪽 끝 z=4.40 아래는 출입구로 열림!) ----
  const mcW = MC.x1 - MC.x0, mcD = MC.z1 - MC.z0;
  const mcBody = addBox(scene, mcW, 0.9, mcD, 0x15203f, MC.cx, 0.45, MC.cz);
  const mcTop = addBox(scene, mcW + 0.05, 0.06, mcD + 0.05, 0x3a4b70, MC.cx, 0.93, MC.cz);
  upgradeToStandard(mcBody, 'brick', 2, 1, 2.2, 1.0, 0.0, 1.0);
  try { mcBody.material.color.setHex(0x0f1830); } catch (e) {}
  upgradeToStandard(mcTop, 'brushed', 2, 1, 2.0, 0.5, 0.2, 0.9);
  mcTop.receiveShadow = true; mcBody.castShadow = true;
  addBox(scene, 0.04, 0.05, mcD - 0.25, 0xffd23f, MC.x0 - 0.03, 0.8, MC.cz, { basic: true, opacity: 0.9 });
  addBox(scene, mcW + 0.02, 0.05, 0.04, 0x35e7ff, MC.cx, 0.86, MC.z1 + 0.02, { basic: true, opacity: 0.8 });
  // 완성 접시 트레이 판 (카운터 위 · 통로 쪽 가장자리)
  const TB = L.trayBoard;
  addBox(scene, 0.38, 0.035, TB.z1 - TB.z0, 0x2b2318, TB.x, 0.978, (TB.z0 + TB.z1) / 2);
  addBox(scene, 0.32, 0.012, TB.z1 - TB.z0 - 0.1, 0x4a3a26, TB.x, 0.999, (TB.z0 + TB.z1) / 2, { basic: true, opacity: 0.9 });

  // v5.2: 모니터 2대: 위(작은 z) 민원접수 · 아래(큰 z) 주문 모니터
  //       — 화면을 홀(동쪽)이 아니라 조리실 안쪽(서쪽 −X)으로 돌려 세운다!
  //       법선 = (sin ry, 0, cos ry) = (−0.85, 0, +0.52): 주 방향은 서쪽(조리실 입장 가능 구역)이고,
  //       조리대 앞(화구 옆)에 선 알바생과 따라오는 카메라 쪽(남서)으로 살짝 틀어 정면으로 읽힌다. (글씨 미반전)
  const MON_RY = -1.02;
  const monNx = Math.sin(MON_RY), monNz = Math.cos(MON_RY);   // 화면 앞쪽 법선
  const monSx = -3.44, monSy = 1.50;
  const monDefs = [
    { z: L.monComplaintZ, text: '민원접수', sub: 'COMPLAINT', c1: '#ff5ab8', c2: '#ffd1ea', bg: 'rgba(36,8,24,0.95)' },
    { z: L.monOrderZ, text: '주문 모니터', sub: 'ORDER POS', c1: '#3dffa2', c2: '#d9ffef', bg: 'rgba(6,26,18,0.95)' }
  ];
  monDefs.forEach(function (md, i) {
    // 카운터 위 모니터 받침·기둥·본체(화면 뒤) — 모두 화면과 같은 각도로 안쪽을 향해 틀어 세움
    addBox(scene, 0.20, 0.05, 0.34, 0x1a2036, monSx - monNx * 0.17, 0.985, md.z - monNz * 0.17, { ry: MON_RY });
    addBox(scene, 0.11, 0.40, 0.11, 0x101426, monSx - monNx * 0.14, 1.16, md.z - monNz * 0.14, { ry: MON_RY });
    addBox(scene, 0.66, 0.45, 0.075, 0x101426, monSx - monNx * 0.065, monSy, md.z - monNz * 0.065, { ry: MON_RY });
    const tex = canvasTexture(512, 320, function (g, Wc, Hc) {
      g.fillStyle = md.bg; g.fillRect(0, 0, Wc, Hc);
      g.strokeStyle = md.c1; g.lineWidth = 10; roundRectPath(g, 8, 8, Wc - 16, Hc - 16, 26); g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = md.c1; g.shadowBlur = 26; g.fillStyle = md.c1;
      g.font = '900 ' + (md.text.length > 4 ? 84 : 118) + 'px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif';
      g.fillText(md.text, Wc / 2, Hc / 2 - 18);
      g.shadowBlur = 0; g.fillStyle = md.c2; g.font = '900 34px "Jua", "Noto Sans CJK KR", sans-serif';
      g.fillText('— ' + md.sub + ' —', Wc / 2, Hc - 48);
    });
    const mat = new T.MeshBasicMaterial({ map: tex, transparent: true });
    // 화면: 본체 앞면보다 살짝 앞(법선 방향)에 두고 ry = MON_RY → 앞면이 조리실 안쪽을 향한다.
    // 보는 사람이 앞면을 바라보므로 글씨는 정상(미반전).
    const scr = addPlane(scene, 0.62, 0.42, mat, monSx + monNx * 0.02, monSy, md.z + monNz * 0.02, { ry: MON_RY });
    W.neonMats.push({ mat: mat, phase: i * 0.8 });
    if (i === 0) W.tex2d.monComplaint = tex.image; else W.tex2d.monOrder = tex.image;
    // 탭 히트박스: 조리실 안쪽(서쪽)에서 보이는 모니터 화면 앞 — 가까이서 탭하면 POS 드로어
    addHitbox(scene, 0.72, 1.15, 0.86, monSx - monNx * 0.2, 1.3, md.z - monNz * 0.2, { kind: 'pos' });
  });
  // 조리실 명판 (북쪽 낮은 벽 위 기둥에 세워 남쪽 카메라를 향해)
  addBox(scene, 0.05, 0.5, 0.05, 0x222a44, -4.92, 1.2, KW.z1 + 0.03);
  addBox(scene, 0.05, 0.5, 0.05, 0x222a44, -3.92, 1.2, KW.z1 + 0.03);
  const plateMat = new T.MeshBasicMaterial({ map: textPlateTexture('조리실', '#35e7ff', { w: 384, h: 128, size: 0.5, r: 22 }), transparent: true });
  addPlane(scene, 1.15, 0.38, plateMat, -4.42, 1.56, KW.z1 + 0.04);
  W.tex2d.plateKitchen = plateMat.map.image;

  // 22:00 CUT 네온 (야간에만) — L자 벽 위 로비 쪽에 걸린 배너
  const cutMat = new T.MeshBasicMaterial({ map: textPlateTexture('22:00 CUT · 신분증 검사', '#ff4d5e', { w: 640, h: 128, size: 0.4, r: 26 }), transparent: true });
  const cutSign = addPlane(scene, 2.3, 0.44, cutMat, -1.5, 2.5, L.lWallZ + 0.08);
  cutSign.visible = false;
  W.cutSign = cutSign;
  W.cutMat = cutMat;
  W.cutPos = { x: -1.5, y: 2.5, z: L.lWallZ + 0.1 };
  W.tex2d.cut = cutMat.map.image;

  // 조리대(가스레인지) = 조리 탭 히트박스
  addHitbox(scene, stW + 0.1, 1.5, stD + 0.1, ST.cx, 0.75, ST.cz, { kind: 'station' });
  // 모니터 카운터 본체도 조리대 탭 (모니터 위 pos 히트박스가 우선)
  addHitbox(scene, mcW + 0.06, 1.2, mcD + 0.06, MC.cx, 0.6, MC.cz, { kind: 'station' });
}

/* ---- 음료 판매대 (도면: 왼쪽 벽, 입구 위 · 2×2 = 4칸) ---- */
function buildDrinks() {
  const D = L.drinks;
  const w = D.x1 - D.x0, d = D.z1 - D.z0;
  const dBody = addBox(scene, w, 1.05, d, 0x14203c, D.cx, 0.525, D.cz);
  addBox(scene, w + 0.08, 0.07, d + 0.08, 0x3a5a86, D.cx, 1.085, D.cz);
  upgradeToStandard(dBody, 'brick', 2, 1, 2.0, 1.0, 0.0, 1.0);
  addBox(scene, 0.04, 0.045, d - 0.2, 0x35e7ff, D.x1 + 0.03, 0.86, D.cz, { basic: true, opacity: 0.9 });
  // 2×2 = 4칸 음료 진열함 + 병·캔
  const binDefs = [[D.x0 + 0.62, D.z0 + 0.55], [D.x0 + 0.62, D.z0 + 1.62], [D.x0 + 1.75, D.z0 + 0.55], [D.x0 + 1.75, D.z0 + 1.62]];
  const bottleCols = [0xff3b5c, 0x35e7ff, 0xffd23f, 0x3dffa2];
  binDefs.forEach(function (b, i) {
    addBox(scene, 0.88, 0.12, 0.88, 0x0d1830, b[0], 1.16, b[1]);
    addBox(scene, 0.78, 0.03, 0.78, 0x1f3a6a, b[0], 1.225, b[1], { basic: true, opacity: 0.75 });
    const bc = bottleCols[i];
    for (let k = 0; k < 6; k++) {
      addCyl(scene, 0.055, 0.062, 0.22, bc, b[0] - 0.24 + (k % 3) * 0.24, 1.35, b[1] - 0.19 + Math.floor(k / 3) * 0.38, { glow: false });
      addCyl(scene, 0.03, 0.03, 0.06, 0xfff3b0, b[0] - 0.24 + (k % 3) * 0.24, 1.49, b[1] - 0.19 + Math.floor(k / 3) * 0.38, { basic: true });
    }
  });
  // '음료 판매대' 네온 간판 (남쪽 = 카메라 쪽) + 기둥
  const signMat = new T.MeshBasicMaterial({ map: neonSignTexture('음료 판매대', '#35e7ff', '#b9f4ff', { size: 0.42, h: 192 }), transparent: true });
  addBox(scene, 0.05, 0.52, 0.05, 0x222a44, D.cx - 0.85, 1.38, D.z1 - 0.12);
  addBox(scene, 0.05, 0.52, 0.05, 0x222a44, D.cx + 0.85, 1.38, D.z1 - 0.12);
  addPlane(scene, 2.2, 0.42, signMat, D.cx, 1.72, D.z1 - 0.04);
  W.neonMats.push({ mat: signMat, phase: 0.9 });
  try { W.tex2d.signDrink = signMat.map.image; } catch (e) {}
}

/* ---- 시간계산 부스 (도면: 입구 바로 오른쪽, 하단 중앙) ---- */
function buildKiosk() {
  const Kk = L.kiosk;
  const w = Kk.x1 - Kk.x0, d = Kk.z1 - Kk.z0;
  const cz = (Kk.z0 + Kk.z1) / 2;
  const booth = addBox(scene, w, 1.0, d, 0x1b2250, Kk.cx, 0.5, cz);
  const btop = addBox(scene, w + 0.08, 0.07, d + 0.08, 0x3b4a8a, Kk.cx, 1.035, cz);
  upgradeToStandard(booth, 'brick', 2, 1, 2.0, 1.0, 0.0, 1.0);
  upgradeToStandard(btop, 'brushed', 2, 1, 2.0, 0.5, 0.2, 0.9);
  addBox(scene, w - 0.3, 0.04, 0.05, 0x35e7ff, Kk.cx, 0.86, Kk.z0 - 0.03, { basic: true, opacity: 0.9 });
  // 터치 스크린 캔버스 (위쪽+카메라를 향해 기울임)
  const c = makeCanvas(512, 256);
  const g = c.getContext('2d');
  g.fillStyle = '#071226'; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#35e7ff'; g.lineWidth = 8; roundRectPath(g, 5, 5, 502, 246, 22); g.stroke();
  g.fillStyle = '#35e7ff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 64px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif'; g.fillText('시간계산', 256, 56);
  g.fillStyle = '#ffe14d'; g.font = '900 54px "Jua", "Black Han Sans", sans-serif'; g.fillText('1시간 1,500원', 256, 126);
  g.fillStyle = '#3dffa2'; roundRectPath(g, 34, 178, 200, 54, 14); g.fill();
  g.fillStyle = '#04241a'; g.font = '900 32px "Jua", sans-serif'; g.fillText('요금 충전', 134, 207);
  g.fillStyle = '#ff3ea5'; roundRectPath(g, 278, 178, 200, 54, 14); g.fill();
  g.fillStyle = '#fff'; g.font = '900 32px "Jua", sans-serif'; g.fillText('카드 결제', 378, 207);
  const kioskTex = new T.CanvasTexture(c);
  kioskTex.encoding = T.sRGBEncoding;
  W.tex2d.kiosk = c;
  const scrMat = new T.MeshBasicMaterial({ map: kioskTex, transparent: false });
  const scr = addPlane(scene, 1.52, 0.76, scrMat, Kk.cx, 1.31, cz - 0.12, { rx: -1.02 });
  // '시간계산' 간판 + 기둥
  const signMat = new T.MeshBasicMaterial({ map: neonSignTexture('시간계산', '#ffe14d', '#fff3b0', { size: 0.5, h: 192 }), transparent: true });
  addBox(scene, 0.05, 0.5, 0.05, 0x222a44, Kk.cx - 0.75, 1.55, Kk.z0 + 0.05);
  addBox(scene, 0.05, 0.5, 0.05, 0x222a44, Kk.cx + 0.75, 1.55, Kk.z0 + 0.05);
  addPlane(scene, 1.7, 0.42, signMat, Kk.cx, 1.88, Kk.z0 + 0.02);
  W.neonMats.push({ mat: signMat, phase: 1.7 });
  try { W.tex2d.kioskSign = signMat.map.image; } catch (e) {}
  addHitbox(scene, w + 0.2, 1.6, d + 0.15, Kk.cx, 0.8, cz, { kind: 'kiosk' });
}

/* =========================================================
   v6.0: 🚬 흡연실 유리 부스 (3D) — 매장 로비 오른쪽 바깥 · 문 개통(z 7.45~9.05)
   - 유리 부스 · '흡연실' 네온 간판 · 유리문(닫힘 기본, smoke_door 때 열림) · 재떨이 · 꽁초 3개
   - 2D 폴백은 drawSmokeRoom2D / draw2DDynamic 에서 동일하게 그림
   ========================================================= */
function buildSmokeRoom() {
  const SM = L.smoke;
  const w = SM.x1 - SM.x0, d = SM.z1 - SM.z0;
  let sfloor;
  try { sfloor = new T.MeshLambertMaterial({ map: floorTexture(3, 3), color: 0x8a90b6 }); } catch (e) { sfloor = lambert(0x262d55); }
  const fl = addPlane(scene, w, d, sfloor, SM.cx, 0.012, SM.cz, { rx: -Math.PI / 2 }); fl.receiveShadow = true;
  let cfloor;
  try { cfloor = new T.MeshLambertMaterial({ map: floorTexture(2, 2), color: 0xa5aad0 }); } catch (e) { cfloor = lambert(0x262d55); }
  addPlane(scene, 1.16, SM.doorZ1 - SM.doorZ0, cfloor, 0.37, 0.011, (SM.doorZ0 + SM.doorZ1) / 2, { rx: -Math.PI / 2 });
  addBox(scene, w - 0.1, 0.016, 0.05, 0xffb347, SM.cx, 0.024, SM.z0 + 0.08, { basic: true, opacity: 0.55 });
  addBox(scene, 0.05, 0.016, d - 0.2, 0xffb347, SM.x0 + 0.08, 0.024, SM.cz, { basic: true, opacity: 0.42 });
  // 유리벽
  const glass = new T.MeshLambertMaterial({ color: 0x8fe0ff, transparent: true, opacity: 0.22, emissive: 0x1a4a66, emissiveIntensity: 0.65 });
  const post = 0x2a3558;
  function gwall(cx, cz, ww, dd) { const m = addBox(scene, ww, 1.85, dd, 0xffffff, cx, 0.93, cz); m.material = glass; m.userData.noShadow = true; return m; }
  gwall(SM.cx, SM.z0 - 0.03, w + 0.1, 0.06);
  gwall(SM.cx, SM.z1 + 0.03, w + 0.1, 0.06);
  gwall(SM.x1 + 0.03, SM.cz, 0.06, d + 0.1);
  const wNLen = SM.doorZ0 - SM.z0, wSLen = SM.z1 - SM.doorZ1;
  gwall(SM.x0 - 0.03, SM.z0 + wNLen / 2, 0.06, wNLen);
  gwall(SM.x0 - 0.03, SM.doorZ1 + wSLen / 2, 0.06, wSLen);
  // 기둥
  [[SM.x0, SM.z0], [SM.x1, SM.z0], [SM.x1, SM.z1], [SM.x0, SM.z1], [SM.x0, SM.doorZ0], [SM.x0, SM.doorZ1]].forEach(function (p) {
    addBox(scene, 0.1, 2.0, 0.1, post, p[0], 1.0, p[1]);
  });
  addBox(scene, w + 0.12, 0.08, 0.08, post, SM.cx, 1.94, SM.z0);
  // '흡연실' 네온 간판 (북쪽 유리 안쪽 · 카메라 쪽)
  const signMat = new T.MeshBasicMaterial({ map: textPlateTexture('흡연실', '#ffb347', { w: 512, h: 160, size: 0.6, r: 30, bg: 'rgba(24,12,4,0.86)' }), transparent: true });
  addPlane(scene, 1.5, 0.47, signMat, SM.cx, 2.12, SM.z0 + 0.09);
  W.neonMats.push({ mat: signMat, phase: 1.3 });
  try { W.tex2d.smokeSign = signMat.map.image; } catch (e) {}
  // 유리문 (서쪽 개구부 · 닫힘 기본)
  const doorGrp = new T.Group();
  const dp = addBox(doorGrp, 0.05, 1.62, 1.5, 0xffffff, SM.x0 - 0.02, 0.83, (SM.doorZ0 + SM.doorZ1) / 2);
  dp.material = new T.MeshLambertMaterial({ color: 0xffc46b, transparent: true, opacity: 0.34, emissive: 0x6a3a10, emissiveIntensity: 0.7 });
  addBox(doorGrp, 0.08, 1.68, 0.07, post, SM.x0 - 0.02, 0.84, SM.doorZ0 + 0.02);
  addBox(doorGrp, 0.08, 1.68, 0.07, post, SM.x0 - 0.02, 0.84, SM.doorZ1 - 0.02);
  addBox(doorGrp, 0.08, 0.07, 1.5, post, SM.x0 - 0.02, 1.66, (SM.doorZ0 + SM.doorZ1) / 2);
  addBox(doorGrp, 0.09, 0.32, 0.06, 0xffd23f, SM.x0 - 0.08, 0.86, SM.doorZ1 - 0.16);
  scene.add(doorGrp);
  W.smokeDoor = doorGrp;
  // 재떨이 스탠드 + 꽁초 3개(smoke_butt 때 표시)
  addCyl(scene, 0.16, 0.2, 0.62, 0x363c52, 4.55, 0.31, 9.55, { seg: 12 });
  addCyl(scene, 0.2, 0.16, 0.06, 0x8a909e, 4.55, 0.66, 9.55, { seg: 12 });
  const butts = new T.Group();
  SM.buttSpots.forEach(function (bp, i) {
    const c1 = addCyl(butts, 0.022, 0.022, 0.11, 0xfff6e0, bp.x, 0.045, bp.z, { seg: 8 });
    c1.rotation.z = Math.PI / 2; c1.rotation.y = i * 0.9;
    const c2 = addCyl(butts, 0.026, 0.026, 0.035, 0xd9782a, bp.x + 0.045, 0.045, bp.z + 0.012 * (i - 1), { seg: 8 });
    c2.rotation.z = Math.PI / 2;
  });
  butts.visible = false;
  scene.add(butts);
  W.smokeButts = butts;
  // 부스 전체 탭 히트박스 → 흡연실 상호작용
  addHitbox(scene, w, 2.1, d, SM.cx, 1.0, SM.cz, { kind: 'smoke' });
  W.smoke = { doorOpen: false, puffT: 0 };
}

/* ---------------------------------------------------------
   직접 그린 '이마을' 손그림 얼굴 (3D 머리 텍스처 · 신분증 증명사진 ·
   실제 손님 클로즈업 캔버스 공통 — 로블록스 Man Face 금지)
   --------------------------------------------------------- */
function rrPath(g, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, Math.min(Math.abs(w), Math.abs(h)) / 2));
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}
function drawBrowLine(g, x1, y1, x2, y2, type, side, s, lw, col) {
  g.strokeStyle = col || '#241a14'; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  if (type === 'angry') {
    const bx1 = side < 0 ? x1 : x2, bx2 = side < 0 ? x2 : x1;
    const by1 = y1 - s * 0.025, by2 = y1 + s * 0.08;
    g.moveTo(bx1, by1); g.lineTo(bx2, by2);
  } else if (type === 'raised') {
    g.moveTo(x1, y1 + (side < 0 ? 0.03 : -0.03) * s);
    g.quadraticCurveTo((x1 + x2) / 2, y1 - s * 0.055, x2, y2 + (side < 0 ? -0.03 : 0.03) * s);
  } else if (type === 'sad') {
    g.moveTo(x1, y1 + (side < 0 ? 0.045 : -0.045) * s); g.lineTo(x2, y2 + (side < 0 ? -0.045 : 0.045) * s);
  } else if (type === 'sly') {
    if (side < 0) { g.moveTo(x1, y1 + s * 0.02); g.lineTo(x2, y2 + s * 0.01); }
    else { g.moveTo(x1, y1 + s * 0.05); g.quadraticCurveTo((x1 + x2) / 2, y1 - s * 0.055, x2, y2 + s * 0.01); }
  } else {
    g.moveTo(x1, y1); g.lineTo(x2, y2);
  }
  g.stroke();
}
function drawHeadFront(g, x, y, s, look, mood, round) {
  mood = mood || 'normal';
  look = look || MAEUL;
  const U = function (u) { return x + u * s; };
  const V = function (v) { return y + v * s; };
  const skin = look.skin || MAEUL.skin;
  const hairHex = look.hairHex || MAEUL.hairHex;
  g.save();
  g.fillStyle = skin;
  if (round) { rrPath(g, x, y, s, s, round); g.fill(); } else { g.fillRect(x, y, s, s); }
  g.save();
  if (round) { rrPath(g, x, y, s, s, round); g.clip(); }

  // ---- 앞머리 ----
  const hs = look.hairStyle || 'bald';
  if (!look.capHex && !look.beanieHex && hs !== 'bald') {
    g.fillStyle = hairHex;
    const top = y - s * 0.03;
    if (hs === 'short') {
      rrPath(g, x - s * 0.02, top, s * 1.04, s * 0.25, s * 0.08); g.fill();
      rrPath(g, x - s * 0.02, y, s * 0.075, s * 0.34, s * 0.03); g.fill();
      rrPath(g, x + s * 0.945, y, s * 0.075, s * 0.34, s * 0.03); g.fill();
      g.beginPath(); g.moveTo(U(0.16), V(0.19)); g.lineTo(U(0.27), V(0.29)); g.lineTo(U(0.35), V(0.19)); g.closePath(); g.fill();
    } else if (hs === 'bowl') {
      rrPath(g, x - s * 0.03, top, s * 1.06, s * 0.36, s * 0.1); g.fill();
      rrPath(g, x - s * 0.03, y, s * 0.095, s * 0.56, s * 0.04); g.fill();
      rrPath(g, x + s * 0.935, y, s * 0.095, s * 0.56, s * 0.04); g.fill();
    } else if (hs === 'wave') {
      rrPath(g, x - s * 0.03, top, s * 1.06, s * 0.22, s * 0.1); g.fill();
      for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(U(0.16 + i * 0.226), V(0.2), s * 0.105, 0, Math.PI * 2); g.fill(); }
      rrPath(g, x - s * 0.03, y + s * 0.02, s * 0.08, s * 0.42, s * 0.04); g.fill();
      rrPath(g, x + s * 0.95, y + s * 0.02, s * 0.08, s * 0.42, s * 0.04); g.fill();
    } else if (hs === 'bob') {
      rrPath(g, x - s * 0.04, top, s * 1.08, s * 0.28, s * 0.12); g.fill();
      rrPath(g, x - s * 0.05, y, s * 0.135, s * 0.8, s * 0.05); g.fill();
      rrPath(g, x + s * 0.915, y, s * 0.135, s * 0.8, s * 0.05); g.fill();
    }
  }
  // ---- 모자 ----
  if (look.capHex) {
    g.fillStyle = look.capHex;
    rrPath(g, x - s * 0.05, y - s * 0.07, s * 1.1, s * 0.3, s * 0.1); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.22)';
    rrPath(g, x + s * 0.1, y + s * 0.185, s * 0.8, s * 0.08, s * 0.04); g.fill();
    g.fillStyle = look.capHex;
    rrPath(g, x + s * 0.11, y + s * 0.165, s * 0.78, s * 0.1, s * 0.05); g.fill();
    g.beginPath(); g.arc(U(0.5), y - s * 0.055, s * 0.05, 0, Math.PI * 2); g.fill();
  }
  // ---- 볼터치 ----
  g.fillStyle = 'rgba(255,110,130,0.26)';
  [0.235, 0.765].forEach(function (u) { g.beginPath(); g.ellipse(U(u), V(0.65), s * 0.078, s * 0.044, 0, 0, Math.PI * 2); g.fill(); });

  // ---- 눈썹 (분노 시 V자 찡그림) ----
  const bt = mood === 'angry' ? 'angry' : (look.brow || 'flat');
  const lwBrow = Math.max(2, s * (mood === 'angry' ? 0.06 : 0.05));
  drawBrowLine(g, U(0.2), V(0.355), U(0.44), V(0.355), bt, -1, s, lwBrow, '#241a14');
  drawBrowLine(g, U(0.56), V(0.355), U(0.8), V(0.355), bt, 1, s, lwBrow, '#241a14');

  // ---- 눈 ----
  const eyeCol = '#15120f';
  [-1, 1].forEach(function (side) {
    const cx = U(0.5 + side * 0.185), cy = V(0.52);
    g.save(); g.translate(cx, cy);
    g.fillStyle = eyeCol;
    if (mood === 'angry') {
      g.rotate(side * -0.3);
      g.beginPath(); g.ellipse(0, 0, s * 0.08, s * 0.036, 0, 0, Math.PI * 2); g.fill();
    } else if (look.eyes === 'sharp') {
      g.rotate(side * 0.3);
      g.beginPath(); g.ellipse(0, 0, s * 0.078, s * 0.05, 0, 0, Math.PI * 2); g.fill();
    } else if (look.eyes === 'droopy') {
      g.rotate(side * -0.32);
      g.beginPath(); g.ellipse(0, 0, s * 0.078, s * 0.055, 0, 0, Math.PI * 2); g.fill();
    } else {
      g.beginPath(); g.ellipse(0, 0, s * 0.064, s * 0.088, 0, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.beginPath(); g.arc(-side * s * 0.02, -s * 0.028, s * 0.021, 0, Math.PI * 2); g.fill();
    g.restore();
  });
  // ---- 코 ----
  g.strokeStyle = 'rgba(90,50,25,0.62)';
  g.lineWidth = Math.max(1.5, s * 0.024); g.lineCap = 'round';
  g.beginPath(); g.moveTo(U(0.49), V(0.57)); g.quadraticCurveTo(U(0.535), V(0.615), U(0.468), V(0.618)); g.stroke();

  // ---- 입 ----
  if (mood === 'angry') {
    g.fillStyle = '#4e1014';
    rrPath(g, U(0.355), V(0.69), s * 0.29, s * 0.175, s * 0.07); g.fill();
    g.fillStyle = '#ffffff';
    rrPath(g, U(0.39), V(0.7), s * 0.22, s * 0.04, s * 0.015); g.fill();
    g.fillStyle = '#d9534f';
    g.beginPath(); g.ellipse(U(0.5), V(0.825), s * 0.085, s * 0.038, 0, 0, Math.PI * 2); g.fill();
  } else {
    const mt = look.mouth || 'smile';
    if (mt === 'flat') {
      g.strokeStyle = '#4a2418'; g.lineWidth = Math.max(2, s * 0.038); g.lineCap = 'round';
      g.beginPath(); g.moveTo(U(0.4), V(0.755)); g.lineTo(U(0.6), V(0.755)); g.stroke();
    } else if (mt === 'o') {
      g.fillStyle = '#4a2418';
      g.beginPath(); g.ellipse(U(0.5), V(0.755), s * 0.048, s * 0.058, 0, 0, Math.PI * 2); g.fill();
    } else if (mt === 'smirk') {
      g.strokeStyle = '#4a2418'; g.lineWidth = Math.max(2, s * 0.038); g.lineCap = 'round';
      g.beginPath(); g.moveTo(U(0.37), V(0.75)); g.quadraticCurveTo(U(0.53), V(0.805), U(0.65), V(0.735)); g.stroke();
      g.beginPath(); g.moveTo(U(0.63), V(0.725)); g.lineTo(U(0.69), V(0.715)); g.stroke();
    } else {
      g.strokeStyle = '#4a2418'; g.lineWidth = Math.max(2, s * 0.038); g.lineCap = 'round';
      g.beginPath(); g.moveTo(U(0.375), V(0.735)); g.quadraticCurveTo(U(0.5), V(0.81), U(0.625), V(0.735)); g.stroke();
    }
  }
  // ---- 수염 ----
  if (look.beard === 'mustache') {
    g.fillStyle = '#2a1a12';
    g.beginPath(); g.ellipse(U(0.415), V(0.675), s * 0.095, s * 0.034, -0.22, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(U(0.585), V(0.675), s * 0.095, s * 0.034, 0.22, 0, Math.PI * 2); g.fill();
  } else if (look.beard === 'marker') {
    // 매직펜으로 삐뚤빼뚤 그린 가짜 수염
    g.strokeStyle = '#141414'; g.lineWidth = Math.max(1.6, s * 0.026); g.lineCap = 'round';
    g.beginPath(); g.moveTo(U(0.29), V(0.75)); g.quadraticCurveTo(U(0.5), V(0.95), U(0.71), V(0.75)); g.stroke();
    const ticks = [[0.33, 0.815, 0.31, 0.855], [0.39, 0.85, 0.38, 0.895], [0.46, 0.875, 0.46, 0.92], [0.53, 0.875, 0.54, 0.92], [0.6, 0.85, 0.62, 0.895], [0.67, 0.815, 0.69, 0.855]];
    ticks.forEach(function (p) { g.beginPath(); g.moveTo(U(p[0]), V(p[1])); g.lineTo(U(p[2]), V(p[3])); g.stroke(); });
    g.beginPath(); g.moveTo(U(0.4), V(0.672)); g.lineTo(U(0.47), V(0.688)); g.stroke();
    g.beginPath(); g.moveTo(U(0.6), V(0.672)); g.lineTo(U(0.53), V(0.688)); g.stroke();
  }
  // ---- 점(미인점/볼점) ----
  if (look.mole && look.mole !== 'none') {
    const MP = { cheekL: [0.215, 0.665], cheekR: [0.785, 0.665], underL: [0.33, 0.615], underR: [0.67, 0.615], chin: [0.6, 0.775] };
    const mpos = MP[look.mole];
    if (mpos) { g.fillStyle = '#1a1410'; g.beginPath(); g.arc(U(mpos[0]), V(mpos[1]), Math.max(1.6, s * 0.024), 0, Math.PI * 2); g.fill(); }
  }
  // ---- 안경 ----
  if (look.glasses === 'black') {
    g.strokeStyle = '#14141c'; g.lineWidth = Math.max(2.5, s * 0.05); g.lineJoin = 'round';
    rrPath(g, U(0.155), V(0.405), s * 0.31, s * 0.245, s * 0.05); g.stroke();
    rrPath(g, U(0.535), V(0.405), s * 0.31, s * 0.245, s * 0.05); g.stroke();
    g.beginPath(); g.moveTo(U(0.465), V(0.5)); g.lineTo(U(0.535), V(0.5)); g.stroke();
    g.beginPath(); g.moveTo(U(0.155), V(0.48)); g.lineTo(U(0.015), V(0.45)); g.stroke();
    g.beginPath(); g.moveTo(U(0.845), V(0.48)); g.lineTo(U(0.985), V(0.45)); g.stroke();
  } else if (look.glasses === 'gold') {
    g.strokeStyle = '#a8801c'; g.lineWidth = Math.max(2, s * 0.036);
    [[0.31, 0.525], [0.69, 0.525]].forEach(function (c) {
      g.fillStyle = 'rgba(200,235,255,0.2)';
      g.beginPath(); g.arc(U(c[0]), V(c[1]), s * 0.135, 0, Math.PI * 2); g.fill(); g.stroke();
    });
    g.beginPath(); g.moveTo(U(0.445), V(0.505)); g.quadraticCurveTo(U(0.5), V(0.475), U(0.555), V(0.505)); g.stroke();
    g.beginPath(); g.moveTo(U(0.175), V(0.505)); g.lineTo(U(0.015), V(0.46)); g.stroke();
    g.beginPath(); g.moveTo(U(0.825), V(0.505)); g.lineTo(U(0.985), V(0.46)); g.stroke();
  }
  g.restore();
  g.restore();
}
// 증명사진('id') · 문 앞 실제 손님 클로즈업('live') — 좌우 대조용 인물화
function drawPortrait(g, w, h, look, mode) {
  look = look || MAEUL;
  g.clearRect(0, 0, w, h);
  if (mode === 'id') {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#d9ecf8'); bg.addColorStop(1, '#a9c4d9');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.18)';
    for (let i = 0; i < 6; i++) g.fillRect(0, i * h / 6, w, 2);
  } else {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1b2350'); bg.addColorStop(1, '#0a0d1c');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const glow = g.createRadialGradient(w * 0.5, h * 0.38, w * 0.05, w * 0.5, h * 0.45, w * 0.85);
    glow.addColorStop(0, 'rgba(255,62,165,0.35)'); glow.addColorStop(0.5, 'rgba(53,231,255,0.12)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = glow; g.fillRect(0, 0, w, h);
  }
  // 어깨 (R6 블록 상의)
  const shTop = h * 0.8;
  const shirt = look.shirtHex || MAEUL.shirtHex;
  g.fillStyle = shirt;
  rrPath(g, w * 0.1, shTop, w * 0.8, h * 0.24, Math.min(w, h) * 0.09); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.2)';
  rrPath(g, w * 0.38, shTop, w * 0.24, h * 0.06, 4); g.fill();
  // 목
  g.fillStyle = look.skin;
  g.fillRect(w * 0.42, h * 0.72, w * 0.16, h * 0.1);
  g.fillStyle = 'rgba(0,0,0,0.12)';
  g.fillRect(w * 0.42, h * 0.72, w * 0.16, h * 0.028);
  // 머리 (살짝 둥근 R6 큐브)
  const s = Math.min(w * 0.74, h * 0.66);
  const hx = (w - s) / 2, hy = h * 0.085;
  g.fillStyle = look.skin;
  rrPath(g, hx - s * 0.075, hy + s * 0.42, s * 0.1, s * 0.18, s * 0.04); g.fill();
  rrPath(g, hx + s * 0.975, hy + s * 0.42, s * 0.1, s * 0.18, s * 0.04); g.fill();
  drawHeadFront(g, hx, hy, s, look, 'normal', s * 0.12);
  g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = Math.max(1.5, s * 0.018);
  rrPath(g, hx, hy, s, s, s * 0.12); g.stroke();
  if (mode === 'id') {
    g.fillStyle = 'rgba(255,255,255,0.07)';
    for (let yy = 0; yy < h; yy += 6) g.fillRect(0, yy, w, 1);
  } else {
    g.strokeStyle = 'rgba(53,231,255,0.55)'; g.lineWidth = 3; rrPath(g, 3, 3, w - 6, h - 6, 14); g.stroke();
    g.fillStyle = 'rgba(53,231,255,0.10)'; g.fillRect(0, 0, w, h * 0.08);
    g.fillStyle = 'rgba(53,231,255,0.07)';
    for (let yy = 0; yy < h; yy += 5) g.fillRect(0, yy, w, 1);
  }
}
function makeFaceTexture(look) {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  const tex = new T.CanvasTexture(c);
  try { tex.encoding = T.sRGBEncoding; } catch (e) {}
  tex.anisotropy = 2;
  const draw = function (lk, mood) {
    try {
      g.clearRect(0, 0, 128, 128);
      drawHeadFront(g, 0, 0, 128, lk, mood || 'normal', 0);
      tex.needsUpdate = true;
    } catch (e) {}
  };
  draw(look, 'normal');
  return { canvas: c, ctx: g, tex: tex, draw: draw, mood: 'normal', look: look };
}
function setCharFace(c, mood) {
  try {
    const f = c && c.refs && c.refs.face;
    if (!f || f.mood === mood) return;
    f.mood = mood;
    f.draw(f.look, mood);
  } catch (e) {}
}
// v5.1: 모서리가 부드럽게 둥글어진 '공용 라운드 박스' 지오메트리 헬퍼
//  - BoxGeometry 격자를 모서리 쪽으로 압축한 뒤 내부 박스 + 구면(r)으로 투영 → 꼭짓점·모서리가 모두 둥근 R6 피규어 느낌
//  - 표면 법선은 둥근 박스의 해석적 법선(SDF gradient) → 베벨/모서리가 매끈하게 빛남
//  - 같은 치수는 RB_GEO 캐시로 공유(캐릭터 여러 명이 같은 지오메트리 재사용 → 성능 안전)
const RB_GEO = {};
function makeRoundedBoxGeometry(w, h, d, r, seg) {
  r = Math.max(0.002, Math.min(r, Math.min(w, h, d) / 2 - 0.002));
  const key = [w, h, d, r, seg || 2].map(function (v) { return Math.round(v * 2000); }).join('|');
  if (RB_GEO[key]) return RB_GEO[key];
  const n = (seg || 2) + 2;   // seg 2 → 4분할(점 5개), seg 3 → 5분할(점 6개)
  const geo = new T.BoxGeometry(w, h, d, n, n, n);
  const pos = geo.attributes.position;
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  const comp = function (v, half) {
    const t = Math.min(1, Math.abs(v) / half);
    const u = 1 - Math.pow(1 - t, 3);   // 모서리(±half) 쪽에 점을 촘촘히
    return (v < 0 ? -1 : 1) * u * half;
  };
  for (let i = 0; i < pos.count; i++) {
    const x = comp(pos.getX(i), w / 2), y = comp(pos.getY(i), h / 2), z = comp(pos.getZ(i), d / 2);
    const cx = clamp(x, -hw, hw), cy = clamp(y, -hh, hh), cz = clamp(z, -hd, hd);
    const dx = x - cx, dy = y - cy, dz = z - cz;
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (len > 0.00001) {
      const k = r / len;
      pos.setXYZ(i, cx + dx * k, cy + dy * k, cz + dz * k);
    } else {
      pos.setXYZ(i, x, y, z);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  // 해석적 법선으로 덮어써 면 경계(모서리)도 매끈하게
  if (geo.attributes.normal) {
    const nor = geo.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const cx = clamp(x, -hw, hw), cy = clamp(y, -hh, hh), cz = clamp(z, -hd, hd);
      let dx = x - cx, dy = y - cy, dz = z - cz;
      let len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (len < 0.00001) {
        const ex = Math.abs(x) - hw, ey = Math.abs(y) - hh, ez = Math.abs(z) - hd;
        if (ex >= ey && ex >= ez) { dx = x >= 0 ? 1 : -1; dy = 0; dz = 0; }
        else if (ey >= ez) { dx = 0; dy = y >= 0 ? 1 : -1; dz = 0; }
        else { dx = 0; dy = 0; dz = z >= 0 ? 1 : -1; }
        len = 1;
      }
      nor.setXYZ(i, dx / len, dy / len, dz / len);
    }
    nor.needsUpdate = true;
  }
  RB_GEO[key] = geo;
  return geo;
}

// '이마을' R6 6블록 캐릭터 (v5 3D 업그레이드):
//  - 베벨 둥근 큐브 머리·몸통·모자(챙+윗단추)·2단 신발(갑피+밑창) · 헤드셋(밴드+이어컵+마이크) · 안경테 · 두꺼운 앞치마(목끈·허리끈·주머니·명찰)
//  - 앞/옆/뒤 면 음영 대비(색 톤 분리 + 조명) · 접촉 그림자 · 손그림 얼굴 텍스처(Man Face 금지)
function darkenHex(hex, f) {
  try {
    const n = parseInt(String(hex).replace('#', ''), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(clamp(r * f, 0, 255)); g = Math.round(clamp(g * f, 0, 255)); b = Math.round(clamp(b * f, 0, 255));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  } catch (e) { return hex; }
}
function buildChar(look, opts) {
  opts = opts || {};
  const U6 = 0.29; // R6 1스터드
  look = look || MAEUL;
  const skin = look.skin || MAEUL.skin;
  const shirtHex = look.shirtHex || MAEUL.shirtHex;
  const pantsHex = look.pantsHex || MAEUL.pantsHex;
  const g = new T.Group();
  const skinMat = lambert(skin);
  const shirtMat = lambert(shirtHex);
  const shirtDark = lambert(darkenHex(shirtHex, 0.78));
  const pantsMat = lambert(pantsHex);
  const pantsDark = lambert(darkenHex(pantsHex, 0.76));
  const shoeMat = lambert(0x252840);
  const soleMat = lambert(0x0c0c14);
  const darkMetal = lambert(0x1a1e2c);

  // v5.3: 정통 로블록스 R6 기본 바디 — 미세 베벨 직사각형 1개씩(몸통 2×2×1 · 팔/다리 1×2×1 · 머리 소프트 큐브)
  //        어깨·허리·목 틈 없이 딱 붙는 묵직한 블록 (소매·커프스·손·신발·벨트·카라 등 잔부품 제거)
  function r6Box(w, h, d, mat, x, y, z, r) {
    const m = new T.Mesh(makeRoundedBoxGeometry(w, h, d, (r === undefined ? Math.min(w, d) * 0.14 : r), 2), mat);
    m.position.set(x, y, z);
    return m;
  }
  function limb(w, h, d, mat, px, py, pz) {
    // 피벗(어깨/골반)에서 아래로 h 만큼 곧게 뻗는 직사각형 R6 팔다리 (틈·겹침 없음)
    const grp = new T.Group();
    grp.position.set(px, py, pz);
    const m = new T.Mesh(makeRoundedBoxGeometry(w, h, d, Math.min(w, d) * 0.14, 2), mat);
    m.position.y = -h / 2;
    grp.add(m);
    g.add(grp);
    return grp;
  }
  const LEG_H = U6 * 2;                       // 0.58
  const torsoW = U6 * 2, torsoH = U6 * 2, torsoD = U6;   // 2×2×1 스터드
  const torsoBottom = LEG_H;                  // 0.58
  const torsoTop = torsoBottom + torsoH;      // 1.16
  // ---- 다리: 1×2×1 직사각형 2개 — 골반 바로 아래에 딱 붙어(좌우 0.145) 앞뒤로 또박또박 스윙 ----
  const legLen = torsoBottom;                 // 지면(0)까지 정확히
  const legPivotY = torsoBottom;
  const legX = U6 / 2;
  const legL = limb(U6, legLen, U6, pantsMat, -legX, legPivotY, 0);
  const legR = limb(U6, legLen, U6, pantsMat, legX, legPivotY, 0);
  // ---- 몸통: 2×2×1 든든한 사각 블록 (칼라·벨트 없음, 목·어깨·허리 틈 없이 밀착) ----
  const torso = r6Box(torsoW, torsoH, torsoD, shirtMat, 0, torsoBottom + torsoH / 2, 0, 0.045);
  g.add(torso);
  // ---- 팔: 1×2×1 직사각형 2개 — 어깨 양옆에 틈 없이 딱 붙어(0.435) 흔들리는 묵직한 블록 ----
  const armLen = U6 * 2;
  const armX = torsoW / 2 + U6 / 2;           // 0.435 = 몸통 옆면 + 팔 반폭 (정확히 맞닿음)
  const armPivotY = torsoTop;                 // 어깨선 = 팔 상단 (들뜸·꺾임 없음)
  const armL = limb(U6, armLen, U6, shirtMat, -armX, armPivotY, 0);
  const armR = limb(U6, armLen, U6, shirtMat, armX, armPivotY, 0);
  // 쟁반을 들 손 위치 앵커(보이는 손 블록 없음 — 정통 R6)
  const handR = new T.Group(), handL = new T.Group();
  handL.position.set(0, -armLen + 0.05, 0); armL.add(handL);
  handR.position.set(0, -armLen + 0.05, 0); armR.add(handR);
  // ---- 머리: R6 소프트 큐브(매끈한 모서리) — 어깨선에 틈 없이 바로 얹힘 ----
  const HEAD = 0.38;
  const headGrp = new T.Group();
  headGrp.position.set(0, torsoTop - 0.005, 0);
  g.add(headGrp);
  const face = makeFaceTexture(look);
  const headGeo = makeRoundedBoxGeometry(HEAD, HEAD, HEAD, 0.115, 4);
  const headMats = [skinMat, skinMat, skinMat, skinMat, new T.MeshLambertMaterial({ map: face.tex }), skinMat];
  const head = new T.Mesh(headGeo, headMats);
  head.position.set(0, HEAD / 2, 0);
  headGrp.add(head);
  const CP = { px: 0, py: torsoTop - 0.005, pz: 0 }; // 머리 기준 부품(모자·머리카락·안경·헤드셋) 피벗

  // ---- 머리카락 (민머리 기본, 일부만 스타일 변형 — 곡선 베벨) ----
  const hs = look.hairStyle || 'bald';
  const hy = HEAD / 2;
  if (hs !== 'bald') {
    const hairMat = lambert(look.hairHex || MAEUL.hairHex);
    const topSlab = new T.Mesh(makeRoundedBoxGeometry(HEAD + 0.035, 0.1, HEAD + 0.035, 0.046, 2), hairMat);
    topSlab.position.set(0, hy + HEAD / 2 - 0.035, 0); headGrp.add(topSlab);
    const backSlab = new T.Mesh(makeRoundedBoxGeometry(HEAD + 0.035, hs === 'bob' ? 0.31 : 0.19, 0.08, 0.039, 2), hairMat);
    backSlab.position.set(0, hy + 0.02, -HEAD / 2); headGrp.add(backSlab);
    const sideH = hs === 'short' ? 0.13 : hs === 'bowl' ? 0.22 : hs === 'wave' ? 0.17 : 0.3;
    const sideL = new T.Mesh(makeRoundedBoxGeometry(0.075, sideH, HEAD * 0.72, 0.037, 2), hairMat);
    sideL.position.set(-HEAD / 2, hy + HEAD / 2 - sideH / 2 - 0.01, -0.02); headGrp.add(sideL);
    const sideR = new T.Mesh(makeRoundedBoxGeometry(0.075, sideH, HEAD * 0.72, 0.037, 2), hairMat);
    sideR.position.set(HEAD / 2, hy + HEAD / 2 - sideH / 2 - 0.01, -0.02); headGrp.add(sideR);
    // 앞머리 (두께감 있는 뱅)
    const fringe = new T.Mesh(makeRoundedBoxGeometry(HEAD - 0.03, hs === 'bowl' ? 0.1 : 0.065, 0.06, 0.03, 2), hairMat);
    fringe.position.set(0, hy + HEAD / 2 - (hs === 'bowl' ? 0.075 : 0.055), HEAD / 2 - 0.012); headGrp.add(fringe);
    if (hs === 'wave') {
      for (let i = 0; i < 3; i++) {
        const curl = new T.Mesh(makeRoundedBoxGeometry(0.12, 0.095, 0.09, 0.04, 2), hairMat);
        curl.position.set(-0.11 + i * 0.11, hy + HEAD / 2 - 0.09, HEAD / 2 - 0.005);
        headGrp.add(curl);
      }
    }
  }
  // ---- 모자 (둥근 챙모 + 윗단추 + 앞 로고 패치) ----
  if (look.capHex) {
    const capMat = lambert(look.capHex);
    const capDark = lambert(darkenHex(look.capHex, 0.76));
    const crown = new T.Mesh(makeRoundedBoxGeometry(HEAD + 0.05, 0.15, HEAD + 0.05, 0.07, 3), capMat);
    crown.position.set(0, HEAD / 2 + HEAD - 0.08, 0); headGrp.add(crown);
    const brim = new T.Mesh(makeRoundedBoxGeometry(HEAD - 0.02, 0.045, 0.27, 0.032, 2), capDark);
    brim.position.set(0, HEAD + 0.045, HEAD / 2 + 0.125); headGrp.add(brim);
    const btn = new T.Mesh(new T.CylinderGeometry(0.045, 0.05, 0.035, 12), capDark);
    btn.position.set(0, HEAD + 0.075, 0); headGrp.add(btn);
    const patch = new T.Mesh(makeRoundedBoxGeometry(0.14, 0.075, 0.03, 0.012, 2), lambert(0xffffff));
    patch.position.set(0, HEAD * 0.86, HEAD / 2 + 0.02); headGrp.add(patch);
  }
  // ---- v5.5.1: 검정 비니 포인트 (🥷 몰래 들어온 잼민이 변장 — 3D·2D 공통, 눈썹 위로 살짝 눌러쓴 비니) ----
  if (look.beanieHex) {
    const bnMat = lambert(look.beanieHex);
    const bnDark = lambert(darkenHex(look.beanieHex, 0.72));
    const bn = new T.Mesh(makeRoundedBoxGeometry(HEAD + 0.06, 0.19, HEAD + 0.06, 0.085, 3), bnMat);
    bn.position.set(0, 0.35, 0); headGrp.add(bn);
    const cuff = new T.Mesh(makeRoundedBoxGeometry(HEAD + 0.085, 0.055, HEAD + 0.085, 0.028, 2), bnDark);
    cuff.position.set(0, 0.292, 0); headGrp.add(cuff);
  }
  // ---- 안경테 (검정/골드 3D 프레임: 위·아래 테 + 다리) ----
  if (look.glasses === 'black' || look.glasses === 'gold') {
    const gc = look.glasses === 'gold' ? lambert(0xffd23f, { emissive: 0x6a4a00, ei: 0.45 }) : lambert(0x15151d);
    const gz = HEAD / 2 + 0.018, gy = hy + 0.02;
    [-1, 1].forEach(function (sx) {
      const lx = sx * 0.095;
      const top = new T.Mesh(makeRoundedBoxGeometry(0.135, 0.024, 0.03, 0.011, 2), gc); top.position.set(lx, gy + 0.048, gz); headGrp.add(top);
      const bot = new T.Mesh(makeRoundedBoxGeometry(0.135, 0.024, 0.03, 0.011, 2), gc); bot.position.set(lx, gy - 0.048, gz); headGrp.add(bot);
      const ol = new T.Mesh(makeRoundedBoxGeometry(0.024, 0.12, 0.03, 0.011, 2), gc); ol.position.set(lx - sx * 0.062, gy, gz); headGrp.add(ol);
      const orr = new T.Mesh(makeRoundedBoxGeometry(0.024, 0.12, 0.03, 0.011, 2), gc); orr.position.set(lx + sx * 0.062, gy, gz); headGrp.add(orr);
      const temple = new T.Mesh(makeRoundedBoxGeometry(0.022, 0.032, 0.34, 0.011, 2), gc); temple.position.set(sx * (HEAD / 2 + 0.004), gy + 0.028, 0.02); headGrp.add(temple);
    });
    const bridge = new T.Mesh(makeRoundedBoxGeometry(0.06, 0.024, 0.03, 0.011, 2), gc); bridge.position.set(0, gy + 0.012, gz); headGrp.add(bridge);
  }
  // ---- 헤드셋 (알바·직원: 머리 위 밴드 + 좌우 이어컵 + LED + 마이크 붐) ----
  if (opts.headset || opts.alba) {
    const accentHex = (opts.apronHex !== undefined) ? opts.apronHex : 0x18c6d9;
    const accentMat = lambert(accentHex, { emissive: accentHex, ei: 0.45 });
    const band = new T.Mesh(makeRoundedBoxGeometry(HEAD + 0.05, 0.06, 0.14, 0.028, 2), darkMetal);
    band.position.set(0, HEAD + 0.03, -0.02); headGrp.add(band);
    [-1, 1].forEach(function (sx) {
      const cup = new T.Mesh(makeRoundedBoxGeometry(0.075, 0.16, 0.16, 0.042, 2), darkMetal);
      cup.position.set(sx * (HEAD / 2 + 0.028), hy + 0.015, 0); headGrp.add(cup);
      const led = new T.Mesh(makeRoundedBoxGeometry(0.022, 0.07, 0.07, 0.011, 2), accentMat);
      led.position.set(sx * (HEAD / 2 + 0.072), hy + 0.015, 0); headGrp.add(led);
    });
    const boom = new T.Mesh(makeRoundedBoxGeometry(0.2, 0.03, 0.03, 0.015, 2), darkMetal);
    boom.position.set(0.125, hy - 0.09, HEAD / 2 - 0.02); boom.rotation.z = 0.28; boom.rotation.y = -0.35; headGrp.add(boom);
    const mic = new T.Mesh(new T.IcosahedronGeometry(0.042, 0), accentMat);
    mic.position.set(0.05, hy - 0.125, HEAD / 2 + 0.02); headGrp.add(mic);
  }
  // ---- 유니폼 앞치마 + 명찰 (알바: 청록 / 직원: 역할별 색) ----
  const apronHex = (opts.apronHex !== undefined) ? opts.apronHex : (opts.alba ? 0x18c6d9 : null);
  let badgeCanvas = null;
  if (apronHex !== null && apronHex !== undefined) {
    const apronMat = lambert(apronHex);
    const apronDark = lambert(darkenHex('#' + ('000000' + apronHex.toString(16)).slice(-6), 0.7));
    const apron = new T.Mesh(makeRoundedBoxGeometry(U6 * 1.6, U6 * 1.55, 0.042, 0.03, 2), apronMat);
    apron.position.set(0, LEG_H + U6 * 0.92, U6 / 2 + 0.022); g.add(apron);
    const apronBand = new T.Mesh(makeRoundedBoxGeometry(U6 * 1.6, 0.07, 0.05, 0.032, 2), apronDark);
    apronBand.position.set(0, LEG_H + U6 * 1.62, U6 / 2 + 0.022); g.add(apronBand);
    const pocket = new T.Mesh(makeRoundedBoxGeometry(U6 * 0.72, U6 * 0.34, 0.022, 0.011, 2), apronDark);
    pocket.position.set(0, LEG_H + U6 * 0.52, U6 / 2 + 0.046); g.add(pocket);
    [-1, 1].forEach(function (sx) { // 목끈
      const strap = new T.Mesh(makeRoundedBoxGeometry(0.045, 0.24, 0.03, 0.015, 2), apronDark);
      strap.position.set(sx * 0.15, torsoTop - 0.1, torsoD / 2 + 0.012); g.add(strap);
    });
    const waist = new T.Mesh(makeRoundedBoxGeometry(torsoW + 0.03, 0.05, torsoD + 0.03, 0.026, 2), apronDark);
    waist.position.set(0, LEG_H + U6 * 1.62, 0); g.add(waist);
    const badgeText = (opts.badgeText === null || opts.badgeText === '') ? null : (opts.badgeText || '알바');
    if (badgeText) {
      const bc = makeCanvas(192, 72);
      const bg = bc.getContext('2d');
      bg.fillStyle = '#fff3b0'; roundRectPath(bg, 2, 2, 188, 68, 14); bg.fill();
      bg.fillStyle = '#5a2c00'; bg.font = '900 ' + (badgeText.length > 3 ? 34 : 42) + 'px "Jua", "Noto Sans CJK KR", sans-serif'; bg.textAlign = 'center'; bg.textBaseline = 'middle'; bg.fillText(badgeText, 96, 38);
      badgeCanvas = bc;
      const badgeTex = new T.CanvasTexture(bc);
      badgeTex.encoding = T.sRGBEncoding;
      const badge = new T.Mesh(new T.PlaneGeometry(0.24, 0.09), new T.MeshBasicMaterial({ map: badgeTex, transparent: true }));
      badge.position.set(0, LEG_H + U6 * 1.25, U6 / 2 + 0.046); g.add(badge);
    }
  }
  // v5.5: 꽃무늬 조끼 포인트 — 작은 꽃송이 블록(아줌마 외부 음식 빌런 등)
  if (opts.flowers && opts.flowers.length) {
    const fpos = [[-0.17, 0.98], [0.03, 1.02], [0.18, 0.92], [-0.05, 0.85], [-0.18, 0.77], [0.14, 0.75]];
    for (let fi = 0; fi < fpos.length; fi++) {
      const fcol = opts.flowers[fi % opts.flowers.length];
      const fm = new T.Mesh(makeRoundedBoxGeometry(0.08, 0.08, 0.024, 0.022, 2), basic(fcol));
      fm.position.set(fpos[fi][0], fpos[fi][1], U6 / 2 + 0.075);
      g.add(fm);
    }
  }

  // 부드러운 접촉 그림자(Blob shadow) + 소프트 섀도 캐스터
  try {
    const blob = new T.Mesh(new T.CircleGeometry(0.46, 22), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.36, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.018;
    blob.renderOrder = 1;
    blob.userData.noShadow = true;
    g.add(blob);
    g.traverse(function (m) {
      if (m.isMesh && m !== blob) m.castShadow = true;
    });
  } catch (e) {}

  g.scale.setScalar(opts.scale || 1.0);
  g.userData.refs = { legL: legL, legR: legR, armL: armL, armR: armR, headGrp: headGrp, torso: torso, face: face, baseArmL: -0.06, baseArmR: 0.06, handR: handR, handL: handL, badgeCanvas: badgeCanvas, apronHex: apronHex };
  g.userData.look = look;
  return g;
}

/* ---- v5: 손에 드는 서빙 쟁반(3D) — 캐릭터 refs.handR에 부착, 들고 있으면 쟁반 위에 완성 접시 ---- */
function attachTray(group) {
  const refs = group && group.userData ? group.userData.refs : null;
  if (!refs || !refs.handR || refs.carryTray) return;
  const tray = new T.Group();
  tray.position.set(0, -0.03, 0.03);
  tray.visible = false;
  const board = new T.Mesh(makeRoundedBoxGeometry(0.56, 0.035, 0.4, 0.015, 2), lambert(0x6b5233));
  tray.add(board);
  const rim = new T.Mesh(makeRoundedBoxGeometry(0.6, 0.02, 0.44, 0.01, 2), lambert(0x3a2a18));
  rim.position.y = -0.018; tray.add(rim);
  const anchor = new T.Group(); anchor.position.set(0, 0.03, 0);
  tray.add(anchor);
  refs.handR.add(tray);
  refs.carryTray = tray; refs.carryDishAnchor = anchor; refs.carryDish = null; refs.carryKey = '';
  try { tray.traverse(function (m) { if (m.isMesh) m.userData.noShadow = true; }); } catch (e) {}
}
function syncTray(who) {
  const refs = who && who.refs;
  if (!refs || !refs.carryTray) return;
  // v6.0 (#15553): 알바는 carryTray 배열(최대 4개) · 직원은 기존 단일 carry
  const arr = (who.carryTray && who.carryTray.length) ? who.carryTray.slice(0, CARRY_MAX) : (who.carry ? [who.carry] : []);
  const key = arr.map(function (o) { return o && o.item ? (o.id + '|' + o.item.id) : ''; }).join(',');
  if (refs.carryKey === key) return;
  refs.carryKey = key;
  refs.carryTray.visible = arr.length > 0;
  if (refs.carryDishes) { refs.carryDishes.forEach(function (d) { try { refs.carryDishAnchor.remove(d); } catch (e) {} }); }
  refs.carryDishes = [];
  if (refs.carryDish) { try { refs.carryDishAnchor.remove(refs.carryDish); } catch (e) {} refs.carryDish = null; }
  const slots = [[-0.14, -0.09], [0.14, -0.09], [-0.14, 0.09], [0.14, 0.09]];
  arr.forEach(function (o, i) {
    if (!o || !o.item) return;
    try {
      const d = makeDishMesh(o.item);
      d.scale.setScalar(arr.length > 1 ? 0.5 : 0.95);
      d.position.set(slots[i][0], 0, slots[i][1]);
      refs.carryDishAnchor.add(d);
      refs.carryDishes.push(d);
    } catch (e) {}
  });
  refs.carryDish = refs.carryDishes[0] || null;
}

/* ---- v4: 모니터 텍스처 4종 공유 + 공유 베이직 머티리얼 ---- */
const BMAT = {};
function sharedBasic(key, color, opts) { if (!BMAT[key]) BMAT[key] = basic(color, opts); return BMAT[key]; }
const MON_TEX = [], MON_MAT = [];
function monTex(i) { i = ((i % 4) + 4) % 4; if (!MON_TEX[i]) MON_TEX[i] = monitorTexture(i); return MON_TEX[i]; }
function monMat(i) { i = ((i % 4) + 4) % 4; if (!MON_MAT[i]) MON_MAT[i] = new T.MeshBasicMaterial({ map: monTex(i) }); return MON_MAT[i]; }

/* v5.5: 잠긴 좌석 바닥 라벨 텍스처 — 노란/검정 테이프 + 자물쇠 그림 + '준비 중 · 확장 가능' (이모지 폰트 의존 없음) */
let _seatLockLabelTex = null;
function seatLockLabelTexture() {
  if (_seatLockLabelTex) return _seatLockLabelTex;
  _seatLockLabelTex = canvasTexture(512, 128, function (g, W, H) {
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(6,8,20,0.92)';
    roundRectPath(g, 4, 4, W - 8, H - 8, 22); g.fill();
    // 위/아래 노란-검정 위험 테이프
    for (let row = 0; row < 2; row++) {
      const y = row === 0 ? 8 : H - 22;
      g.save(); g.beginPath(); g.rect(14, y, W - 28, 14); g.clip();
      g.fillStyle = '#ffd23f'; g.fillRect(0, y, W, 14);
      g.fillStyle = '#141414';
      for (let x = -20; x < W + 20; x += 28) {
        g.beginPath(); g.moveTo(x, y + 14); g.lineTo(x + 12, y); g.lineTo(x + 26, y); g.lineTo(x + 14, y + 14); g.closePath(); g.fill();
      }
      g.restore();
    }
    // 자물쇠 그림
    g.strokeStyle = '#ffd23f'; g.lineWidth = 8; g.lineCap = 'round';
    g.beginPath(); g.arc(70, 58, 17, Math.PI, 0); g.stroke();
    g.fillStyle = '#ffd23f'; roundRectPath(g, 44, 56, 52, 40, 8); g.fill();
    g.fillStyle = '#1a1608'; g.beginPath(); g.arc(70, 74, 6, 0, Math.PI * 2); g.fill();
    g.fillRect(67, 76, 6, 12);
    // 텍스트
    g.fillStyle = '#ffe9a0'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 42px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif';
    g.fillText('준비 중 · 확장 가능', 320, 66);
    g.strokeStyle = 'rgba(255,210,63,0.55)'; g.lineWidth = 3; roundRectPath(g, 5, 5, W - 10, H - 10, 21); g.stroke();
  });
  return _seatLockLabelTex;
}

/* v4: 20석 — 5석씩 4줄(1~5, 6~10, 11~15, 16~20).
   반복 부품은 공유 지오메트리+인스턴싱(InstancedMesh)으로 최소 드로우콜/메모리 */
function buildSeat(id) {
  const sp = seatPosOf(id);
  const row = sp.row, col = sp.col;
  const x = L.colX[col];
  const z = L.rowZ[row];
  const side = sp.zone === 'L' ? -1 : 1;  // 왼쪽 존 = 핑크 포인트 / 오른쪽 존 = 시안 포인트
  const accHex = side < 0 ? 0xff3ea5 : 0x35e7ff;
  const seat = {
    id, row, col, zone: sp.zone, x, z, side,
    sx: x, sz: z + L.serveOff,
    state: 'empty', customer: null, order: null, eatT: 0, dirtyGrp: null, hit: null, complaint: null
  };
  const dz = z + L.deskOff;
  const mDeskBody = sharedMat('deskBody', 0x120f2c);
  const mDeskTop = sharedMat('deskTop', 0x221d4a);
  const mAccent = side < 0 ? sharedBasic('accPink', 0xff3ea5) : sharedBasic('accCyan', 0x35e7ff);
  const accKey = side < 0 ? 'accPinkStrip' : 'accCyanStrip';
  const mChairSeat = sharedMat('chairSeat', 0x1e1938);
  const mChairBack = sharedMat('chairBack', 0x191532);
  const mChairDark = sharedMat('chairDark', 0x121219);

  // ---- 책상 + RGB 스트립 (인스턴스) ----
  instAdd('deskBody', sharedGeo('box', 1.8, 0.68, 0.8), mDeskBody, x, 0.34, dz);
  instAdd('deskTop', sharedGeo('box', 1.86, 0.06, 0.9), mDeskTop, x, 0.71, dz);
  instAdd(accKey, sharedGeo('box', 1.8, 0.05, 0.04), mAccent, x, 0.665, dz + 0.42);
  instAdd('monStand', sharedGeo('box', 0.1, 0.32, 0.06), mDeskBody, x, 0.86, dz - 0.28);
  instAdd('monBase', sharedGeo('box', 0.4, 0.04, 0.24), mDeskBody, x, 0.745, dz - 0.26);
  instAdd('keyboard', sharedGeo('box', 0.54, 0.035, 0.2), mDeskBody, x, 0.757, dz + 0.2);
  instAdd('mousepad', sharedGeo('box', 0.3, 0.02, 0.26), sharedMat('pad', 0x151a30), x + 0.48, 0.75, dz + 0.2);
  instAdd('mouse', sharedGeo('box', 0.085, 0.035, 0.13), sharedMat('mouse', 0x22233a), x + 0.48, 0.775, dz + 0.2);
  instAdd('tower', sharedGeo('box', 0.26, 0.5, 0.42), sharedMat('tower', 0x14141f), x + 0.66, 1.0, dz - 0.1);
  // 공유 RGB 머티리얼(무지개 사이클)
  if (!MAT.rgbTower) {
    MAT.rgbTower = new T.MeshLambertMaterial({ color: 0x111119 });
    MAT.rgbTower.emissive = new T.Color(0x35e7ff);
    W.rgbMats.push({ mat: MAT.rgbTower, phase: 0.1, speed: 0.07 });
    MAT.rgbKey = new T.MeshLambertMaterial({ color: 0x111119 });
    MAT.rgbKey.emissive = new T.Color(0xff3ea5);
    W.rgbMats.push({ mat: MAT.rgbKey, phase: 0.55, speed: 0.09 });
  }
  instAdd('towerRgb', sharedGeo('box', 0.02, 0.34, 0.05), MAT.rgbTower, x + 0.525, 1.02, dz - 0.18);
  instAdd('towerRgb', sharedGeo('box', 0.02, 0.34, 0.05), MAT.rgbTower, x + 0.525, 1.02, dz - 0.02);
  instAdd('keyRgb', sharedGeo('box', 0.5, 0.02, 0.03), MAT.rgbKey, x, 0.745, dz + 0.11);
  // ---- 게이밍 의자 (인스턴스) ----
  instAdd('chairBase', sharedGeo('cyl', 0.3, 0.32, 0.05), mChairDark, x, 0.05, z);
  instAdd('chairCol', sharedGeo('cyl', 0.045, 0.05, 0.38), mChairDark, x, 0.26, z);
  instAdd('chairSeat', sharedGeo('box', 0.54, 0.11, 0.54), mChairSeat, x, 0.47, z);
  instAdd('chairBack', sharedGeo('box', 0.54, 0.78, 0.11), mChairBack, x, 0.92, z + 0.25);
  instAdd('chairHead', sharedGeo('box', 0.4, 0.2, 0.1), mChairBack, x, 1.38, z + 0.25);
  instAdd('chairArm', sharedGeo('box', 0.08, 0.045, 0.42), mChairSeat, x - 0.32, 0.68, z);
  instAdd('chairArm', sharedGeo('box', 0.08, 0.045, 0.42), mChairSeat, x + 0.32, 0.68, z);
  instAdd(accKey, sharedGeo('box', 0.03, 0.5, 0.04), mAccent, x - 0.27, 0.92, z + 0.315);
  instAdd(accKey, sharedGeo('box', 0.03, 0.5, 0.04), mAccent, x + 0.27, 0.92, z + 0.315);

  // ---- 모니터 (개별: 화면 2장은 공유 지오메트리/머티리얼) ----
  const mon = new T.Group();
  mon.position.set(x, 1.15, dz - 0.3);
  mon.rotation.x = -0.16;
  scene.add(mon);
  addBox(mon, 0.96, 0.46, 0.05, 0x090a14, 0, 0, -0.035);
  const texAi = (id + row) % 4, texBi = (id + row + 2) % 4;
  const scrL = new T.Mesh(sharedGeo('plane', 0.43, 0.36), monMat(texAi));
  scrL.position.set(-0.215, 0, 0.02); scrL.rotation.y = 0.22; mon.add(scrL);
  const scrR = new T.Mesh(sharedGeo('plane', 0.43, 0.36), monMat(texBi));
  scrR.position.set(0.215, 0, 0.02); scrR.rotation.y = -0.22; mon.add(scrR);
  const monGlowMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, blending: T.AdditiveBlending, depthWrite: false });
  const monGlow = new T.Mesh(sharedGeo('plane', 1.15, 0.62), monGlowMat);
  monGlow.position.set(0, 0, 0.03); mon.add(monGlow);
  seat.monGlowMat = monGlowMat;
  seat.texA = monTex(texAi).image; seat.texB = monTex(texBi).image;
  seat.mon = mon;

  // ---- 좌석 번호 네온 플레이트 (책상 앞면, 카메라 쪽) ----
  const numTex = textPlateTexture(String(id), side < 0 ? '#ff5ab8' : '#4feaff', { w: 192, h: 192, size: 0.62, r: 34 });
  seat.numTex = numTex.image;
  const numMat = new T.MeshBasicMaterial({ map: numTex, transparent: true });
  seat.numMat = numMat;
  seat.numMesh = addPlane(scene, 0.38, 0.38, numMat, x, 0.42, dz + 0.407);
  W.neonMats.push({ mat: numMat, phase: id * 0.7, seatId: id });

  // ---- v5.5: 잠긴 좌석(확장 전) 연출 — 어두운 커버 2개 + 바닥 '준비 중 · 확장 가능' 라벨/테이프 (기본 숨김) ----
  const coverMat = new T.MeshBasicMaterial({ color: 0x02030a, transparent: true, opacity: 0.74, depthWrite: false });
  const lockCover = new T.Mesh(new T.BoxGeometry(1.98, 1.32, 1.04), coverMat);
  lockCover.position.set(x, 0.72, dz); lockCover.visible = false; lockCover.userData.noShadow = true; scene.add(lockCover);
  const lockCoverChair = new T.Mesh(new T.BoxGeometry(0.66, 1.56, 0.66), coverMat);
  lockCoverChair.position.set(x, 0.80, z); lockCoverChair.visible = false; lockCoverChair.userData.noShadow = true; scene.add(lockCoverChair);
  let lockLabel = null;
  try {
    const ltex = seatLockLabelTexture();
    const lmat = new T.MeshBasicMaterial({ map: ltex, transparent: true, depthWrite: false });
    lockLabel = new T.Mesh(new T.PlaneGeometry(1.86, 0.46), lmat);
    lockLabel.rotation.x = -Math.PI / 2;
    lockLabel.position.set(x, 0.038, z + L.serveOff);
    lockLabel.visible = false; lockLabel.userData.noShadow = true;
    scene.add(lockLabel);
  } catch (e) { lockLabel = null; }
  seat.lockCover = lockCover; seat.lockCoverChair = lockCoverChair; seat.lockLabel = lockLabel;
  seat.locked = !Unlock.isOpen(id); seat._unlockFlashT = 0;

  // ---- 청소용 더러운 컵/그릇 (기본 숨김) ----
  const dirty = new T.Group(); scene.add(dirty);
  addCyl(dirty, 0.06, 0.05, 0.16, 0xf5f5f5, x + 0.52, 0.82, dz + 0.06);
  addCyl(dirty, 0.062, 0.062, 0.045, 0xff4d5e, x + 0.52, 0.9, dz + 0.06, { basic: true });
  addCyl(dirty, 0.14, 0.11, 0.09, 0xe8e2d4, x - 0.44, 0.78, dz + 0.12);
  addCyl(dirty, 0.115, 0.115, 0.02, 0x8a5a30, x - 0.44, 0.82, dz + 0.12);
  addBox(dirty, 0.24, 0.015, 0.17, 0xd9c9a3, x + 0.12, 0.755, dz + 0.26);
  {
    const ball = new T.Mesh(new T.IcosahedronGeometry(0.06, 0), lambert(0xf2f2f2));
    ball.position.set(x + 0.3, 0.8, dz + 0.3); dirty.add(ball);
  }
  dirty.visible = false;
  seat.dirtyGrp = dirty;

  // 탭 히트박스 (책상 + 의자)
  seat.hit = addHitbox(scene, 1.84, 1.62, 1.9, x, 0.8, z - 0.55, { kind: 'seat', seatId: id });
  W.seats.push(seat);
  return seat;
}

/* v5.5: 좌석 잠금/해금 시각 상태 적용 (3D — 모니터 OFF·커버·바닥 라벨 / 2D는 seat.locked로 직접 그림) */
function applySeatLockVisuals(seat) {
  if (!seat) return;
  const open = Unlock.isOpen(seat.id);
  seat.locked = !open;
  if (seat.mon) seat.mon.visible = open;
  if (seat.lockCover) seat.lockCover.visible = !open;
  if (seat.lockCoverChair) seat.lockCoverChair.visible = !open;
  if (seat.lockLabel) seat.lockLabel.visible = !open;
  if (!open) { try { seat.monGlowMat.opacity = 0; } catch (e) {} }
}
function applyAllSeatLocks() {
  for (let i = 0; i < W.seats.length; i++) applySeatLockVisuals(W.seats[i]);
  try { if (R2D) R2D.staticKey = ''; } catch (e) {}
}

function makeDishMesh(item) {
  const g = new T.Group();
  const cat = item ? item.cat : 'soup';
  if (cat === 'drink') {
    if (item.can) {
      addCyl(g, 0.07, 0.07, 0.2, item.color, 0, 0.1, 0);
      addCyl(g, 0.075, 0.075, 0.02, 0xd0d0d0, 0, 0.21, 0);
    } else {
      addCyl(g, 0.075, 0.058, 0.22, 0xe8f0f8, 0, 0.11, 0, { opacity: 0.85 });
      addCyl(g, 0.062, 0.05, 0.15, item.color, 0, 0.1, 0);
      addCyl(g, 0.08, 0.08, 0.03, 0xf0f0f0, 0, 0.235, 0);
      addBox(g, 0.02, 0.18, 0.02, 0xffffff, 0.03, 0.3, 0, { rz: 0.2 });
    }
  } else if (cat === 'side' && item.mini === 'sotteok') {
    addCyl(g, 0.13, 0.11, 0.03, 0xf2f2f2, 0, 0.02, 0);
    addBox(g, 0.03, 0.03, 0.34, 0xd9b27a, 0, 0.08, 0);
    addCyl(g, 0.05, 0.05, 0.09, 0xd98a3a, 0, 0.1, -0.07);
    addCyl(g, 0.05, 0.05, 0.1, 0xc9402a, 0, 0.1, 0.06);
    addBox(g, 0.065, 0.02, 0.28, 0xb3202a, 0, 0.155, 0);
  } else if (cat === 'snack') {
    // v6.0: 과자 봉지
    addBox(g, 0.24, 0.32, 0.08, item.color, 0, 0.16, 0);
    addBox(g, 0.25, 0.07, 0.085, 0xffffff, 0, 0.26, 0, { opacity: 0.92 });
    addBox(g, 0.12, 0.1, 0.086, 0xfff3b0, 0, 0.15, 0.002);
  } else if (cat === 'cook') {
    // v6.0: 조리 접시 (볶음밥·치킨·만두)
    addCyl(g, 0.16, 0.12, 0.06, 0x2a2118, 0, 0.03, 0);
    addCyl(g, 0.145, 0.145, 0.03, item.color, 0, 0.07, 0);
    addBox(g, 0.09, 0.05, 0.07, 0xffe08a, -0.03, 0.095, 0.02);
    addBox(g, 0.06, 0.04, 0.05, 0xd9902a, 0.06, 0.09, -0.03);
  } else {
    const bowlCol = (cat === 'stir') ? 0x2a2118 : 0xf2f2f2;
    addCyl(g, 0.145, 0.105, 0.1, bowlCol, 0, 0.05, 0);
    addCyl(g, 0.125, 0.125, 0.025, item.color, 0, 0.105, 0);
    if (cat === 'soup') addCyl(g, 0.05, 0.05, 0.018, 0xffe14d, 0.02, 0.124, 0.01);
    if (cat === 'side') { addBox(g, 0.09, 0.045, 0.07, 0xc9752a, -0.04, 0.125, 0.02); addBox(g, 0.06, 0.02, 0.05, 0xfff2b0, 0.05, 0.125, -0.03); }
    addBox(g, 0.02, 0.2, 0.02, 0xd9b27a, 0.08, 0.17, 0.04, { rz: -0.5 });
    addBox(g, 0.02, 0.2, 0.02, 0xd9b27a, 0.1, 0.17, 0.04, { rz: -0.42 });
  }
  return g;
}

// 알바생 — 이마을 R6 감성(노란-탠 민머리 + 손그림 얼굴) + 청록 앞치마/명찰
const albaLook = { skin: '#F2C98A', hairHex: '#16161e', hairName: '민머리', hairStyle: 'bald', capHex: null, capName: null, glasses: 'none', beard: 'none', mole: 'none', eyes: 'round', brow: 'sly', mouth: 'smile', shirtHex: '#1C1F26', pantsHex: '#2563C9' };
const alba = {
  x: L.albaStart.x, z: L.albaStart.z, yaw: Math.PI, speed: 3.55,
  plan: [], path: [], actT: 0, act: null, carry: null, carryTray: [], walkT: 0, moving: false,
  group: null, refs: null, calmSeatId: null, surpriseT: 0
};
// v6.0 (#15553): 🍽️ 쟁반 멀티 서빙 — 알바는 쟁반에 최대 4개까지 동시에 들고 다닐 수 있다!
const CARRY_MAX = 4;
function carryCount() { return (alba.carryTray && alba.carryTray.length) ? alba.carryTray.length : 0; }
function syncAlbaCarry() { alba.carry = (alba.carryTray && alba.carryTray.length) ? alba.carryTray[0] : null; }
// 좌석의 '대기 중' 주문과 일치하는 쟁반 아이템 자동 찾기 (해당 주문 우선, 없으면 같은 메뉴)
function findCarriedForSeat(seat) {
  if (!seat || !alba.carryTray || !alba.carryTray.length) return null;
  if (!seat.order || seat.state !== 'waiting') return null;
  const list = (typeof seatOutstandingOrders === 'function') ? seatOutstandingOrders(seat) : [seat.order];
  for (let k = 0; k < list.length; k++) {
    const o = list[k];
    if (!o || o.status !== 'carried') continue;
    let idx = alba.carryTray.indexOf(o);
    if (idx < 0 && o.item) idx = alba.carryTray.findIndex(function (x) { return x.status === 'carried' && x.item && x.item.id === o.item.id; });
    if (idx >= 0) return alba.carryTray[idx];
  }
  return null;
}
function removeCarriedOrder(order) {
  if (!alba.carryTray) return;
  const i = alba.carryTray.indexOf(order);
  if (i >= 0) alba.carryTray.splice(i, 1);
  syncAlbaCarry();
}
const albaGroup = buildChar(albaLook, { alba: true, pants: 0x28305a, headset: true, apronHex: 0x18c6d9, badgeText: '알바' });
attachTray(albaGroup);
albaGroup.position.set(alba.x, 0, alba.z);
albaGroup.rotation.y = alba.yaw;
scene.add(albaGroup);
alba.group = albaGroup;
alba.refs = albaGroup.userData.refs;

/* =========================================================
   길찾기 (그리드 A* + 직선 스무딩)
   ========================================================= */
const GRID = { cell: 0.3, minX: -5.6, minZ: -9.5, cols: 39, rows: 70 };
function cellCenter(c, r) { return { x: GRID.minX + (c + 0.5) * GRID.cell, z: GRID.minZ + (r + 0.5) * GRID.cell }; }
function cellOf(x, z) {
  return {
    c: clamp(Math.floor((x - GRID.minX) / GRID.cell), 0, GRID.cols - 1),
    r: clamp(Math.floor((z - GRID.minZ) / GRID.cell), 0, GRID.rows - 1)
  };
}
// v5.3: 직원·손님 길찾기용 — COLLIDERS 기준 NPC_R 여유 반경 확보 (가구에 몸이 파고들지 않음)
function navWalkable(x, z) { return circleFree(x, z, NPC_R); }
function nearestWalkableCell(x, z) {
  let { c, r } = cellOf(x, z);
  if (navWalkable(cellCenter(c, r).x, cellCenter(c, r).z)) return { c, r };
  let best = null, bd = 1e9;
  for (let dc = -6; dc <= 6; dc++) for (let dr = -6; dr <= 6; dr++) {
    const nc = c + dc, nr = r + dr;
    if (nc < 0 || nr < 0 || nc >= GRID.cols || nr >= GRID.rows) continue;
    const p = cellCenter(nc, nr);
    if (!navWalkable(p.x, p.z)) continue;
    const d = dist2(p.x, p.z, x, z);
    if (d < bd) { bd = d; best = { c: nc, r: nr }; }
  }
  return best || { c, r };
}
function lineWalkable(ax, az, bx, bz) {
  const d = dist2(ax, az, bx, bz);
  const steps = Math.max(1, Math.ceil(d / 0.12));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    if (!navWalkable(x, z)) {
      // 목적지 자체가 통로 밖 좌석/살짝 가장자리면 마지막 0.35는 허용
      if (i === steps && dist2(x, z, bx, bz) < 0.01) return true;
      return false;
    }
  }
  return true;
}
function findPath(fx, fz, tx, tz) {
  // 목표가 비워크면 가장 가까운 워크 셀
  if (!navWalkable(tx, tz)) {
    const nw = nearestWalkableCell(tx, tz); const p = cellCenter(nw.c, nw.r); tx = p.x; tz = p.z;
  }
  const s0 = nearestWalkableCell(fx, fz);
  const g0 = nearestWalkableCell(tx, tz);
  const W_ = GRID.cols;
  const key = (c, r) => r * W_ + c;
  const heap = [];
  function hpush(node) {
    heap.push(node); let i = heap.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (heap[p].f <= heap[i].f) break; const t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p; }
  }
  function hpop() {
    const top = heap[0]; const last = heap.pop();
    if (heap.length) {
      heap[0] = last; let i = 0;
      for (;;) {
        let l = i * 2 + 1, r = l + 1, m = i;
        if (l < heap.length && heap[l].f < heap[m].f) m = l;
        if (r < heap.length && heap[r].f < heap[m].f) m = r;
        if (m === i) break;
        const t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m;
      }
    }
    return top;
  }
  const came = new Map();
  const gScore = new Map();
  const closed = new Set();
  const sk = key(s0.c, s0.r);
  gScore.set(sk, 0);
  hpush({ c: s0.c, r: s0.r, g: 0, f: dist2(cellCenter(s0.c, s0.r).x, cellCenter(s0.c, s0.r).z, tx, tz) });
  let found = false, guard = 0;
  const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  while (heap.length && guard++ < 20000) {
    const cur = hpop();
    const k = key(cur.c, cur.r);
    if (closed.has(k)) continue;
    closed.add(k);
    if (cur.c === g0.c && cur.r === g0.r) { found = true; break; }
    for (let di = 0; di < dirs.length; di++) {
      const d = dirs[di];
      const nc = cur.c + d[0], nr = cur.r + d[1];
      if (nc < 0 || nr < 0 || nc >= W_ || nr >= GRID.rows) continue;
      const np = cellCenter(nc, nr);
      if (!navWalkable(np.x, np.z)) continue;
      if (d[2] > 1) {
        const p1 = cellCenter(cur.c + d[0], cur.r), p2 = cellCenter(cur.c, cur.r + d[1]);
        if (!navWalkable(p1.x, p1.z) || !navWalkable(p2.x, p2.z)) continue;
      }
      const nk = key(nc, nr);
      if (closed.has(nk)) continue;
      const ng = cur.g + d[2] * GRID.cell;
      if (gScore.has(nk) && ng >= gScore.get(nk) - 1e-6) continue;
      gScore.set(nk, ng);
      came.set(nk, k);
      hpush({ c: nc, r: nr, g: ng, f: ng + dist2(np.x, np.z, tx, tz) * 1.05 });
    }
  }
  const pts = [];
  if (!found) {
    pts.push({ x: tx, z: tz });
  } else {
    let ck = key(g0.c, g0.r);
    let c = g0.c, r = g0.r;
    while (!(c === s0.c && r === s0.r)) {
      const p = cellCenter(c, r);
      pts.push({ x: p.x, z: p.z });
      const pk = came.get(ck);
      if (pk === undefined) break;
      c = pk % W_; r = Math.floor(pk / W_); ck = pk;
    }
    pts.reverse();
    pts.push({ x: tx, z: tz });
  }
  // 직선 스무딩
  const full = [{ x: fx, z: fz }].concat(pts);
  const out = [];
  let i = 0;
  while (i < full.length - 1) {
    let j = full.length - 1;
    for (; j > i + 1; j--) {
      if (lineWalkable(full[i].x, full[i].z, full[j].x, full[j].z)) break;
    }
    out.push(full[j]);
    i = j;
  }
  return out;
}

/* =========================================================
   알바생 이동/행동 컨트롤러
   ========================================================= */
function albaCancel() {
  alba.plan = [];
  alba.idx = 0;
  alba.path = [];
  alba.actT = 0;
  alba.actStep = null;
}
function albaPlan(steps) {
  // steps: [{x, z, act, data, dur}]
  const s0 = steps[0];
  alba.plan = steps;
  alba.idx = 0;
  alba.actT = 0;
  alba.actStep = null;
  alba.calmSeatId = null;
  for (let i = 0; i < steps.length; i++) steps[i]._done = false;
  alba.path = findPath(alba.x, alba.z, s0.x, s0.z);
  alba.arrived = false;
  cam.manual = false;
  // 이동 명령 피드백 리플(시안 링)
  if (typeof spawnRipple === 'function') spawnRipple(s0.x, s0.z, true);
}
function albaAngleTo(x, z) { return Math.atan2(x - alba.x, z - alba.z); }
function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * clamp(t, 0, 1);
}
function updateAlba(dt) {
  const refs = alba.refs;
  if (alba.plan.length === 0) {
    // 대기 모션
    alba.moving = false;
    if (alba.surpriseT > 0) {
      // v5: 띵동! 주문/민원 알림에 알바가 깜짝 놀라는 모션
      alba.surpriseT = Math.max(0, alba.surpriseT - dt);
      const j = Math.sin(clamp(alba.surpriseT / 0.45, 0, 1) * Math.PI);
      alba.group.position.set(alba.x, j * 0.12, alba.z);
      refs.armL.rotation.x = -j * 2.3; refs.armR.rotation.x = -j * 2.3;
      refs.armL.rotation.z = -j * 0.4; refs.armR.rotation.z = j * 0.4;
      refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
      alba.group.rotation.y = angleLerp(alba.group.rotation.y, alba.yaw, dt * 8);
      return;
    }
    refs.armL.rotation.z = lerp(refs.armL.rotation.z || 0, 0, dt * 10);
    refs.armR.rotation.z = lerp(refs.armR.rotation.z || 0, 0, dt * 10);
    alba.walkT += dt * 2;
    const bob = Math.sin(alba.walkT) * 0.012;
    alba.group.position.set(alba.x, bob, alba.z);
    refs.legL.rotation.x = lerp(refs.legL.rotation.x, 0, dt * 10);
    refs.legR.rotation.x = lerp(refs.legR.rotation.x, 0, dt * 10);
    refs.armL.rotation.x = lerp(refs.armL.rotation.x, -0.05, dt * 10);
    refs.armR.rotation.x = lerp(refs.armR.rotation.x, carryCount() > 0 ? -2.35 : 0.05, dt * 10);
    alba.group.rotation.y = angleLerp(alba.group.rotation.y, alba.yaw, dt * 8);
    return;
  }
  const step = alba.plan[alba.idx];
  if (!step) { albaCancel(); return; }

  if (alba.actT > 0) {
    alba.actT -= dt;
    // 행동 중 모션 (팔 들기/숙이기 · 청소 쓱쓱 · 민원 조치)
    alba.moving = false;
    const t = Math.sin(clamp(1 - alba.actT / 0.35, 0, 1) * Math.PI);
    const actName = alba.actStep ? alba.actStep.act : '';
    if (actName === 'clean') {
      refs.armR.rotation.x = -1.1 - t * 0.3; refs.armR.rotation.z = Math.sin(t * Math.PI * 5) * 0.45;
      refs.armL.rotation.x = -0.55; refs.armL.rotation.z = -0.2;
      alba.group.position.set(alba.x, t * 0.02, alba.z);
    } else if (actName === 'resolveComplaint') {
      refs.armR.rotation.x = -1.5 - Math.sin(t * Math.PI * 2) * 0.4; refs.armL.rotation.x = -0.6 - t * 0.4;
      refs.armR.rotation.z = 0; refs.armL.rotation.z = 0;
      alba.group.position.set(alba.x, t * 0.03, alba.z);
    } else if (actName === 'startCook') {
      refs.armR.rotation.x = -1.25 + Math.sin(alba.actT * 18) * 0.25; refs.armL.rotation.x = -1.0 - Math.sin(alba.actT * 18) * 0.15;
      alba.group.position.set(alba.x, t * 0.02, alba.z);
    } else {
      refs.armR.rotation.x = -0.05 - t * 1.8;
      refs.armL.rotation.x = -0.05 - t * 0.6;
      alba.group.position.set(alba.x, t * 0.03, alba.z);
    }
    if (alba.actT <= 0) {
      alba.actT = 0;
      alba.actStep = null;
      advanceAlbaStep();
    }
    return;
  }

  // 아직 행동 전: 경로 따라 이동
  if (step.act && !step._done && alba.path.length === 0) {
    // 도착 → 행동 실행
    step._done = true;
    alba.actStep = step;
    alba.yaw = Math.atan2(step.x - alba.x, step.z - alba.z);
    alba.actT = step.dur || 0.3;
    runAlbaAction(step);
    return;
  }
  if (alba.path.length === 0) {
    advanceAlbaStep();
    return;
  }
  const wp = alba.path[0];
  const dx = wp.x - alba.x, dz = wp.z - alba.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.045) {
    alba.path.shift();
    return;
  }
  const stepLen = Math.min(d, alba.speed * dt);
  alba.x += (dx / d) * stepLen;
  alba.z += (dz / d) * stepLen;
  alba.yaw = Math.atan2(dx, dz);
  alba.group.rotation.y = angleLerp(alba.group.rotation.y, alba.yaw, dt * 14);
  alba.moving = true;
  alba.walkT += dt * 11;
  const sw = Math.sin(alba.walkT);
  refs.legL.rotation.x = sw * 0.72;
  refs.legR.rotation.x = -sw * 0.72;
  if (carryCount() > 0) {
    refs.armR.rotation.x = -2.35; // 🍽️ 쟁반 들기 (v6.0: 최대 4개 멀티 서빙)
    refs.armL.rotation.x = -sw * 0.45;
  } else {
    refs.armL.rotation.x = -sw * 0.66;
    refs.armR.rotation.x = sw * 0.66;
  }
  alba.group.position.set(alba.x, Math.abs(Math.sin(alba.walkT)) * 0.045, alba.z);
  // 발소리
  if (sw > 0.96 || sw < -0.96) {
    if (!alba._stepSndAt || performance.now() - alba._stepSndAt > 260) {
      alba._stepSndAt = performance.now();
      Sound.step();
    }
  }
}
function advanceAlbaStep() {
  alba.idx++;
  alba.actStep = null;
  if (alba.idx >= alba.plan.length) {
    alba.plan = [];
    alba.idx = 0;
    alba.path = [];
    return;
  }
  const nx = alba.plan[alba.idx];
  alba.path = findPath(alba.x, alba.z, nx.x, nx.z);
}

/* =========================================================
   3D → 2D 버블 / 플로팅 텍스트 / 토스트
   ========================================================= */
const bubbleRoot = $('bubbles');
const bubbles = new Map();
const _pv = new T.Vector3();

function setBubble(id, opts) {
  if (!opts) {
    const b = bubbles.get(id);
    if (b) { b.el.remove(); bubbles.delete(id); }
    return;
  }
  let b = bubbles.get(id);
  if (!b) {
    const el = document.createElement('div');
    el.className = 'bubble';
    el.addEventListener('pointerdown', function (e) {
      e.stopPropagation(); e.preventDefault();
      const cur = bubbles.get(id);
      if (cur && cur.onTap) cur.onTap(e);
    });
    bubbleRoot.appendChild(el);
    b = { el, html: null, cls: null, ringEl: null, barEl: null, ringPct: -1, ringCol: null, deepPct: -1, onTap: null, pos: { x: 0, y: 0, z: 0 }, dotsOn: -1, p: 0, bw: 60, bh: 76 };
    bubbles.set(id, b);
  }
  b.p = opts.p || 0;
  if (b.html !== opts.html) {
    b.el.innerHTML = opts.html;
    b.html = opts.html;
    b.ringEl = b.el.querySelector('.b-ring');
    b.barEl = b.el.querySelector('.b-bar i');
    b.urgentEl = b.el.querySelector('.b-ring');
    b.ringPct = -1; b.barPct = -1; b.dotsOn = -1;
    if (opts.html.indexOf('b-say') >= 0) { b.bw = 204; b.bh = 82; }
    else if (opts.html.indexOf('b-ring') >= 0) { b.bw = 56; b.bh = 86; }
    else if (opts.html.indexOf('b-chip') >= 0) { b.bw = 86; b.bh = 34; }
    else if (opts.html.indexOf('b-float') >= 0) { b.bw = 46; b.bh = 78; }
    else { b.bw = 70; b.bh = 36; }
  }
  if (opts.pulse !== undefined && b.urgentEl) {
    const cls2 = opts.pulse ? 'urgent' : '';
    if (b.pulseCls !== cls2) {
      b.pulseCls = cls2;
      b.urgentEl.classList.toggle('urgent', !!opts.pulse);
    }
  }
  const newCls = 'bubble' + (opts.cls ? ' ' + opts.cls : '') + (opts.onTap ? ' tap' : '');
  if (b.cls !== newCls) { b.el.className = newCls; b.cls = newCls; }
  b.onTap = opts.onTap || null;
  if (opts.ring !== undefined && b.ringEl) {
    const pct = Math.round(clamp(opts.ring, 0, 1) * 100);
    if (b.ringPct !== pct) { b.ringPct = pct; b.ringEl.style.setProperty('--p', (pct / 100).toFixed(2)); }
    if (opts.ringColor && b.ringCol !== opts.ringColor) { b.ringCol = opts.ringColor; b.ringEl.style.setProperty('--c', opts.ringColor); }
  }
  if (opts.bar !== undefined && b.barEl) {
    const pct = Math.round(clamp(opts.bar, 0, 1) * 100);
    if (b.barPct !== pct) { b.barPct = pct; b.barEl.style.width = pct + '%'; }
  }
  if (opts.dots !== undefined) {
    if (b.dotsOn !== opts.dots) {
      b.dotsOn = opts.dots;
      const dots = b.el.querySelectorAll('.b-dots i');
      dots.forEach((d, i) => d.classList.toggle('on', i < opts.dots));
    }
  }
  b.pos.x = opts.pos[0]; b.pos.y = opts.pos[1]; b.pos.z = opts.pos[2];
}

function updateBubblePositions() {
  const w = window.innerWidth, h = window.innerHeight;
  const list = [];
  bubbles.forEach((b) => { list.push(b); });
  // v4: 20석 대응 — 우선순위(긴급/검사/서빙) 높은 버블부터 배치, 겹치면 낮은 쪽 숨김
  list.sort(function (a, b) { return (b.p || 0) - (a.p || 0); });
  const placed = [];
  let shown = 0;
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    const pr = projectWorldToScreen(b.pos.x, b.pos.y, b.pos.z);
    const x = pr.x, y = pr.y;
    let hide = !pr.ok || x < -90 || x > w + 90 || y < -90 || y > h + 100;
    if (!hide) {
      const bw = b.bw || 60, bh = b.bh || 76;
      const x0 = x - bw / 2, x1 = x + bw / 2, y0 = y - bh, y1 = y;
      for (let k = 0; k < placed.length; k++) {
        const q = placed[k];
        if (x0 < q.x1 - 4 && x1 > q.x0 + 4 && y0 < q.y1 - 4 && y1 > q.y0 + 4) { hide = true; break; }
      }
      if (!hide) placed.push({ x0: x0, x1: x1, y0: y0, y1: y1 });
    }
    if (hide) {
      if (b.el.style.visibility !== 'hidden') b.el.style.visibility = 'hidden';
      continue;
    }
    shown++;
    if (b.el.style.visibility === 'hidden') b.el.style.visibility = 'visible';
    b.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-100%)';
    b.el.style.zIndex = String(R2D.active ? Math.round(y) : Math.round(900 - _pv.z * 400));
  }
  const crowded = shown > 12;
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    const low = (b.p || 0) <= 40;
    const op = (crowded && low) ? '0.62' : '';
    if (b.el.style.opacity !== op) b.el.style.opacity = op;
  }
}

const floatList = [];
const floatLayer = document.createElement('div');
floatLayer.id = 'floats';
document.getElementById('stage').appendChild(floatLayer);
function spawnFloat(text, worldPos, color, dur) {
  const el = document.createElement('div');
  el.className = 'float-text';
  el.textContent = text;
  if (color) el.style.color = color;
  floatLayer.appendChild(el);
  floatList.push({ el, x: worldPos[0], y: worldPos[1], z: worldPos[2], t: 0, dur: dur || 1.0 });
  if (floatList.length > 24) { const old = floatList.shift(); old.el.remove(); }
}
function updateFloats(dt) {
  const w = window.innerWidth, h = window.innerHeight;
  for (let i = floatList.length - 1; i >= 0; i--) {
    const f = floatList[i];
    f.t += dt;
    if (f.t >= f.dur) { f.el.remove(); floatList.splice(i, 1); continue; }
    const pr = projectWorldToScreen(f.x, f.y + f.t * 0.9, f.z);
    const sx = pr.x, sy = pr.y;
    f.el.style.transform = 'translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px) translate(-50%,-50%) scale(' + (1 + Math.min(0.25, f.t * 0.5)).toFixed(2) + ')';
    f.el.style.opacity = String(clamp(1.35 - f.t / f.dur, 0, 1));
  }
}

const toastRoot = $('toasts');
function toast(text, kind, dur) {
  while (toastRoot.children.length >= 3) toastRoot.firstChild.remove();
  const el = document.createElement('div');
  el.className = 'toast' + (kind ? ' ' + kind : '');
  el.textContent = text;
  toastRoot.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 300);
  }, dur || 1500);
}
const flashEls = { red: $('flash-red'), green: $('flash-green'), gold: $('flash-gold') };
const flashTimers = {};
function flash(color, strength) {
  const el = flashEls[color];
  if (!el) return;
  el.style.opacity = String(strength === undefined ? 0.9 : strength);
  clearTimeout(flashTimers[color]);
  flashTimers[color] = setTimeout(() => { el.style.opacity = '0'; }, 140);
}
function shakeStage() {
  const st = $('stage');
  st.classList.remove('shake');
  void st.offsetWidth;
  st.classList.add('shake');
  setTimeout(() => st.classList.remove('shake'), 360);
}

/* =========================================================
   프로시저럴 노이즈 텍스처 · 노멀맵 · 소프트 섀도 · 파티클
   (완전 오프라인 · 결정론적 시드 · 128~256px 캔버스)
   ========================================================= */
const _procCache = {};
function hash2(ix, iy, seed) {
  let h = (ix | 0) * 374761393 + (iy | 0) * 668265263 + (seed | 0) * 1442695041;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return ((h >>> 0) % 10000) / 10000;
}
function vnoise(x, y, seed, period) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const P = Math.max(1, period | 0);
  const w = function (v) { return ((v % P) + P) % P; };
  const a = hash2(w(ix), w(iy), seed), b = hash2(w(ix + 1), w(iy), seed), c = hash2(w(ix), w(iy + 1), seed), d = hash2(w(ix + 1), w(iy + 1), seed);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}
function fbm(x, y, seed, oct, period) {
  let amp = 0.5, f = 1, sum = 0, norm = 0;
  for (let i = 0; i < (oct || 3); i++) {
    sum += vnoise(x * f, y * f, seed + i * 17, period * f) * amp;
    norm += amp; amp *= 0.5; f *= 2;
  }
  return sum / norm;
}
function procHeightCanvas(kind, size, seed) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      let h = 0.5;
      if (kind === 'tile') {
        const gx = (u * 4) % 1, gy = (v * 4) % 1;
        const edge = Math.min(gx, 1 - gx, gy, 1 - gy);
        const groove = edge < 0.04 ? 0 : 1;
        const n = fbm(u * 8, v * 8, seed, 3, 8);
        const grain = hash2(x, y, seed + 9) * 0.06;
        h = groove * (0.66 + n * 0.3) + (1 - groove) * 0.06 + grain;
      } else if (kind === 'brick') {
        const rows = 8;
        const yy = v * rows;
        const ri = Math.floor(yy);
        const fx = (u * 4 + (ri % 2 ? 0.5 : 0)) % 1;
        const fy = yy - ri;
        const mortar = (fx < 0.05 || fy < 0.09) ? 0 : 1;
        const n = fbm(u * 8, v * 8, seed, 3, 8);
        h = mortar * (0.58 + n * 0.36) + (1 - mortar) * (0.04 + n * 0.05);
      } else if (kind === 'brushed') {
        const streak = fbm(u * 4, v * 32, seed, 2, 8);
        const grain = hash2(x, y, seed + 3) * 0.22;
        h = streak * 0.78 + grain * 0.22;
      } else {
        h = fbm(u * 8, v * 8, seed, 4, 8);
      }
      const c8 = Math.max(0, Math.min(255, Math.round(h * 255)));
      const o = (y * size + x) * 4;
      img.data[o] = c8; img.data[o + 1] = c8; img.data[o + 2] = c8; img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}
function heightToNormalCanvas(hc, strength) {
  const w = hc.width, h = hc.height;
  const src = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h);
  const g = out.getContext('2d');
  const img = g.createImageData(w, h);
  const H = function (x, y) { return src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255; };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      let nx = -dx, ny = -dy, nz = 1;
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= l; ny /= l; nz /= l;
      const o = (y * w + x) * 4;
      img.data[o] = Math.round((nx * 0.5 + 0.5) * 255);
      img.data[o + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      img.data[o + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return out;
}
function procTextureSet(kind, size, rx, ry, strength) {
  const key = kind + '_' + size + '_' + rx + '_' + ry + '_' + strength;
  if (_procCache[key]) return _procCache[key];
  // v3: GPU 렌더러가 없으면(2D 폴백/NO_THREE) 노멀맵·러프니스는 아무도 못 보므로 비싼 픽셀 루프를 생략
  if (!renderer) {
    const dummyA = new T.CanvasTexture(makeCanvas(2, 2));
    const dummyB = new T.CanvasTexture(makeCanvas(2, 2));
    const dt = { normal: dummyA, rough: dummyB, height: null };
    _procCache[key] = dt;
    return dt;
  }
  const seed = kind === 'tile' ? 11 : kind === 'brick' ? 23 : kind === 'brushed' ? 37 : 51;
  const hc = procHeightCanvas(kind, size, seed);
  const nc = heightToNormalCanvas(hc, strength || 2.2);
  const ntex = new T.CanvasTexture(nc);
  ntex.wrapS = ntex.wrapT = T.RepeatWrapping;
  ntex.repeat.set(rx, ry);
  ntex.anisotropy = 4;
  const rtex = new T.CanvasTexture(hc);
  rtex.wrapS = rtex.wrapT = T.RepeatWrapping;
  rtex.repeat.set(rx, ry);
  rtex.anisotropy = 4;
  const t = { normal: ntex, rough: rtex, height: hc };
  _procCache[key] = t;
  return t;
}
// 기존 Lambert 메시를 노멀맵+러프니스 적용 Standard 메시로 업그레이드
function upgradeToStandard(mesh, kind, rx, ry, strength, rough, metal, normalScale) {
  try {
    if (!mesh || !mesh.material) return mesh;
    const col = mesh.material.color ? mesh.material.color.getHex() : 0xffffff;
    const mat = new T.MeshStandardMaterial({
      color: col,
      roughness: rough === undefined ? 0.78 : rough,
      metalness: metal === undefined ? 0.08 : metal
    });
    const pt = procTextureSet(kind, 256, rx || 1, ry || 1, strength || 2.2);
    mat.normalMap = pt.normal;
    const ns = normalScale || 1;
    mat.normalScale = new T.Vector2(ns, ns);
    mat.roughnessMap = pt.rough;
    mesh.material = mat;
  } catch (e) {}
  return mesh;
}

function setupShadows() {
  if (!renderer || !renderer.shadowMap) return;
  try {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap || T.PCFShadowMap || 1;
    renderer.shadowMap.needsUpdate = true;
  } catch (e) { return; }
  try {
    dirLight.castShadow = true;
    if (dirLight.shadow) {
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      const sc = dirLight.shadow.camera;
      sc.left = -13; sc.right = 13; sc.top = 14; sc.bottom = -14; sc.near = 1; sc.far = 46;
      sc.updateProjectionMatrix();
      dirLight.shadow.bias = -0.0008;
      dirLight.shadow.normalBias = 0.035;
    }
  } catch (e) {}
  try {
    scene.traverse(function (o) {
      if (!o.isMesh) return;
      if (o.userData && o.userData.interact) return;
      if (o.userData && o.userData.noShadow) return;
      const m = o.material;
      if (!m) return;
      if (m.visible === false) return;
      if (m.transparent && (m.opacity === undefined || m.opacity < 0.55)) return;
      o.castShadow = true;
    });
  } catch (e) {}
}

/* ---------------------------------------------------------
   파티클 풀 (스팀 퍼프 · 기포 · 황금 스파클 · 면/부스러기)
   --------------------------------------------------------- */
function softDiscTexture(size, kind) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const cx = size / 2, cy = size / 2, r = size * 0.46;
  if (kind === 'spark') {
    g.translate(cx, cy);
    const grd = g.createRadialGradient(0, 0, 0, 0, 0, r);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.3, 'rgba(255,240,170,0.9)'); grd.addColorStop(1, 'rgba(255,220,100,0)');
    g.fillStyle = grd;
    g.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const rr2 = i % 2 ? r * 0.3 : r; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
    g.closePath(); g.fill();
    g.beginPath(); g.arc(0, 0, r * 0.32, 0, Math.PI * 2); g.fill();
  } else if (kind === 'bit') {
    g.fillStyle = '#ffffff';
    rrPath(g, size * 0.2, size * 0.32, size * 0.6, size * 0.36, size * 0.16); g.fill();
  } else {
    const grd = g.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)'); grd.addColorStop(0.45, 'rgba(255,255,255,0.5)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    if (kind === 'bubble') { g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = size * 0.07; g.beginPath(); g.arc(cx, cy, r * 0.7, 0, Math.PI * 2); g.stroke(); }
  }
  const t = new T.CanvasTexture(c);
  t.encoding = T.sRGBEncoding;
  return t;
}
function makeParticlePool(max, tex, additive) {
  const geo = new T.BufferGeometry();
  const pos = new Float32Array(max * 3);
  const psize = new Float32Array(max);
  const palpha = new Float32Array(max);
  const pcolor = new Float32Array(max * 3);
  for (let i = 0; i < max; i++) { pos[i * 3 + 1] = -50; pcolor[i * 3] = 1; pcolor[i * 3 + 1] = 1; pcolor[i * 3 + 2] = 1; }
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('psize', new T.BufferAttribute(psize, 1));
  geo.setAttribute('palpha', new T.BufferAttribute(palpha, 1));
  geo.setAttribute('pcolor', new T.BufferAttribute(pcolor, 3));
  const mat = new T.ShaderMaterial({
    uniforms: { map: { value: tex }, uScale: { value: 2000.0 } },
    vertexShader: [
      'uniform float uScale;',
      'attribute float psize;',
      'attribute float palpha;',
      'attribute vec3 pcolor;',
      'varying float vAlpha;',
      'varying vec3 vColor;',
      'void main() {',
      '  vAlpha = palpha; vColor = pcolor;',
      '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
      '  gl_PointSize = clamp(psize * uScale / max(0.5, -mv.z), 1.0, 180.0);',
      '  gl_Position = projectionMatrix * mv;',
      '}'
    ].join('\n'),
    fragmentShader: [
      'uniform sampler2D map;',
      'varying float vAlpha;',
      'varying vec3 vColor;',
      'void main() {',
      '  vec4 t = texture2D(map, gl_PointCoord);',
      '  float a = t.a * vAlpha;',
      '  if (a < 0.01) discard;',
      '  gl_FragColor = vec4(vColor * t.rgb, a);',
      '}'
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: additive ? T.AdditiveBlending : T.NormalBlending
  });
  const pts = new T.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 5;
  scene.add(pts);
  const list = [];
  for (let i = 0; i < max; i++) list.push({ life: 0, max: 1, x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, size: 10, grow: 0, drag: 0, grav: 0, r: 1, g: 1, b: 1, a: 1, sway: 0, phase: 0, alpha: 0 });
  const pool = { max: max, list: list, cursor: 0, geo: geo, pos: pos, psize: psize, palpha: palpha, pcolor: pcolor, pts: pts };
  pool.spawn = function (o) {
    let idx = -1;
    for (let k = 0; k < max; k++) {
      const i = (pool.cursor + k) % max;
      if (list[i].life <= 0) { idx = i; pool.cursor = (i + 1) % max; break; }
    }
    if (idx < 0) { idx = pool.cursor; pool.cursor = (idx + 1) % max; }
    const p = list[idx];
    p.life = o.life || 0.8; p.max = p.life;
    p.x = o.x || 0; p.y = o.y || 0; p.z = o.z || 0;
    p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0;
    p.size = o.size || 12; p.grow = o.grow || 0;
    p.drag = o.drag === undefined ? 0 : o.drag;
    p.grav = o.grav === undefined ? 0 : o.grav;
    p.r = o.r === undefined ? 1 : o.r; p.g = o.g === undefined ? 1 : o.g; p.b = o.b === undefined ? 1 : o.b;
    p.a = o.a === undefined ? 1 : o.a;
    p.sway = o.sway || 0; p.phase = Math.random() * 6.28;
    return p;
  };
  pool.update = function (dt, t) {
    for (let i = 0; i < max; i++) {
      const p = list[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vy += p.grav * dt;
        if (p.drag) { const d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy *= d; p.vz *= d; }
        p.x += p.vx * dt + (p.sway ? Math.sin(t * 3 + p.phase) * p.sway * dt : 0);
        p.y += p.vy * dt; p.z += p.vz * dt;
        p.size += p.grow * dt;
        const k = Math.max(0, p.life / p.max);
        const fin = Math.min(1, (p.max - p.life) / 0.09);
        p.alpha = p.a * fin * Math.min(1, k * 2.4);
      } else p.alpha = 0;
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.life > 0 ? p.y : -50; pos[i * 3 + 2] = p.z;
      psize[i] = p.size; palpha[i] = p.alpha;
      pcolor[i * 3] = p.r; pcolor[i * 3 + 1] = p.g; pcolor[i * 3 + 2] = p.b;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.psize.needsUpdate = true;
    geo.attributes.palpha.needsUpdate = true;
    geo.attributes.pcolor.needsUpdate = true;
  };
  return pool;
}
let PuffPool = null, BubblePool = null, SparkPool = null, BitPool = null;
/* v3: iOS WebGL1 등에서 파티클 ShaderMaterial(attribute psize / gl_PointSize)이
   컴파일 실패하면 3D 파티클만 끄고 게임은 계속 (2D 폴백은 list를 그대로 그림) */
function particleShaderOK() {
  try {
    if (!renderer || typeof renderer.getContext !== 'function') return false;
    const gl = renderer.getContext();
    if (!gl || !gl.createShader) return false;
    const prec = 'precision highp float;\n';
    const vs = prec + 'uniform mat4 modelViewMatrix;\nuniform mat4 projectionMatrix;\nattribute vec3 position;\nuniform float uScale;\nattribute float psize;\nattribute float palpha;\nattribute vec3 pcolor;\nvarying float vAlpha;\nvarying vec3 vColor;\nvoid main(){ vAlpha=palpha; vColor=pcolor; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=clamp(psize*uScale/max(0.5,-mv.z),1.0,180.0); gl_Position=projectionMatrix*mv; }';
    const fs = prec + 'uniform sampler2D map;\nvarying float vAlpha;\nvarying vec3 vColor;\nvoid main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vAlpha; if(a<0.01) discard; gl_FragColor=vec4(vColor*t.rgb,a); }';
    const s1 = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(s1, vs); gl.compileShader(s1);
    const ok1 = gl.getShaderParameter(s1, gl.COMPILE_STATUS); gl.deleteShader(s1);
    const s2 = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(s2, fs); gl.compileShader(s2);
    const ok2 = gl.getShaderParameter(s2, gl.COMPILE_STATUS); gl.deleteShader(s2);
    return !!(ok1 && ok2);
  } catch (e) { return false; }
}
const PARTICLES_3D_OK = !renderer ? true : particleShaderOK();
try {
  PuffPool = makeParticlePool(80, softDiscTexture(64, 'puff'), false);
  BubblePool = makeParticlePool(48, softDiscTexture(64, 'bubble'), false);
  SparkPool = makeParticlePool(56, softDiscTexture(64, 'spark'), true);
  BitPool = makeParticlePool(64, softDiscTexture(32, 'bit'), false);
  if (renderer && !PARTICLES_3D_OK) {
    [PuffPool, BubblePool, SparkPool, BitPool].forEach(function (p) { try { if (p && p.pts) p.pts.visible = false; } catch (e) {} });
  }
} catch (e) { /* 파티클 불가 환경은 조용히 생략 */ }

// 파티클 크기는 월드 단위(≈미터)로 지정 — 화면 픽셀 크기는 셰이더가 자동 스케일
function emitSteamPuff(x, y, z, strong) {
  if (!PuffPool) return;
  PuffPool.spawn({
    x: x + rnd(-0.1, 0.1), y: y + rnd(-0.02, 0.05), z: z + rnd(-0.1, 0.1),
    vx: rnd(-0.05, 0.05), vy: rnd(0.32, 0.55), vz: rnd(-0.05, 0.05),
    size: rnd(0.3, 0.46), grow: rnd(0.34, 0.62), life: rnd(0.7, 1.15),
    r: 1, g: 0.95, b: 0.86, a: strong ? 0.5 : 0.38, sway: 0.06
  });
}
function emitBoilBubble(x, y, z) {
  if (!BubblePool) return;
  BubblePool.spawn({
    x: x + rnd(-0.12, 0.12), y: y + rnd(-0.02, 0.04), z: z + rnd(-0.1, 0.1),
    vx: rnd(-0.04, 0.04), vy: rnd(0.22, 0.42), vz: rnd(-0.04, 0.04),
    size: rnd(0.09, 0.16), grow: rnd(0.06, 0.16), life: rnd(0.35, 0.6),
    r: 1, g: 0.98, b: 0.9, a: 0.9
  });
}
function emitSparkBurst(x, y, z, n) {
  if (!SparkPool) return;
  n = n || 18;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd(-0.2, 0.2);
    const sp = rnd(0.4, 1.1);
    SparkPool.spawn({
      x: x + rnd(-0.1, 0.1), y: y + rnd(-0.05, 0.1), z: z + rnd(-0.1, 0.1),
      vx: Math.cos(a) * sp * 0.6, vy: rnd(0.5, 1.3), vz: Math.sin(a) * sp * 0.4,
      size: rnd(0.4, 0.7), grow: -0.3, life: rnd(0.6, 1.05), grav: -0.9, drag: 0.8,
      r: 1, g: 0.92, b: 0.5, a: 1
    });
  }
}
function emitFoodBits(x, y, z, itemId) {
  if (!BitPool) return;
  const cols = itemId === 'jjap' ? [[0.32, 0.18, 0.08], [0.45, 0.28, 0.12], [0.9, 0.8, 0.5]]
    : itemId === 'chicken' ? [[0.95, 0.78, 0.35], [0.75, 0.3, 0.22], [1, 1, 1]]
      : [[1, 0.86, 0.3], [1, 0.62, 0.25], [1, 0.95, 0.85]];
  const n = 2;
  for (let i = 0; i < n; i++) {
    const c = pick(cols);
    BitPool.spawn({
      x: x + rnd(-0.08, 0.08), y: y + rnd(0, 0.08), z: z + rnd(-0.08, 0.08),
      vx: rnd(-0.22, 0.22), vy: rnd(0.45, 0.95), vz: rnd(-0.14, 0.14),
      size: rnd(0.19, 0.32), grow: -0.06, life: rnd(0.45, 0.72), grav: -1.9,
      r: c[0], g: c[1], b: c[2], a: 1
    });
  }
}
function updateParticles(dt) {
  const t = S.tNow || 0;
  try {
    let uScale = 2000;
    try {
      if (renderer && renderer.domElement) uScale = renderer.domElement.height / (2 * Math.tan(camera.fov * DEG / 2));
    } catch (e) {}
    const pools = [PuffPool, BubblePool, SparkPool, BitPool];
    for (let i = 0; i < pools.length; i++) {
      const pl = pools[i];
      if (!pl) continue;
      if (pl.pts && pl.pts.material && pl.pts.material.uniforms && pl.pts.material.uniforms.uScale) pl.pts.material.uniforms.uScale.value = uScale;
      pl.update(dt, t);
    }
  } catch (e) {}
}

/* =========================================================
   게임 상태
   ========================================================= */
const S = {
  mode: 'title',       // title | playing | settle
  modal: null,         // null | 'id' | 'settle'
  day: 1,
  cfg: dayConfig(1),
  time: 0,
  mental: 3, mentalMax: 3,
  tips: 0, combo: 0, maxCombo: 0,
  stats: null,
  orderSeq: 0, guestSeq: 0, custSeq: 0,
  guestTimer: 0, angryTimer: 0,
  orders: [],
  guests: [],
  leavers: [],
  angries: 0, villainBag: [], shopTab: 'staff',
  calmSeatId: null,
  idGuest: null, idTimer: 0, idMax: 0, idTimedOut: false,
  endReason: '',
  result: null,
  tNow: 0,
  night: false, tenPMDone: false, bannerT: 0,
  idContext: 'door',
  idSmoke: null, stressT: 0, stressNeed: 20, unhappyN: 0,
  // ---- v5 ----
  wallet: 0, hired: {}, pcBoost: false,
  staff: [], complaints: [], complainSeq: 0, posNewT: 0,
  // ---- v6.0 ----
  dust: [], boostT: 0, boostFxT: 0
};
function freshStats() {
  return { served: 0, tips: 0, comboBonus: 0, cookBonus: 0, perfectCooks: 0, idChecks: 0, idCorrect: 0, idWrong: 0, wrongPass: 0, calmed: 0, calmMissed: 0, villains: 0, cleaned: 0, orderLost: 0, guests: 0,
    nightPass: 0, nightCut: 0, checkMissed: 0, nightBonus: 0, pcRev: 0, seatSec: 0, extraOrders: 0, leftEarly: 0,
    complaints: 0, complaintTip: 0, complaintMissed: 0, staffServed: 0, staffCooks: 0, mgrChecks: 0, sneakCaught: 0, foodRev: 0,
    dustCleaned: 0, dustBonus: 0, smokeSpawned: 0, smokeCalmed: 0, smokeMinor: 0, staffDust: 0,
    refunds: 0, refundCount: 0, secCalmed: 0, techFixed: 0, cashierServed: 0 };
}

/* =========================================================
   월드 초기화 & 리셋
   ========================================================= */
try { buildRoom(); } catch (e) { bootErrors.push('room:' + e.message); }
try { buildKitchen(); } catch (e) { bootErrors.push('kitchen:' + e.message); }
try { buildDrinks(); } catch (e) { bootErrors.push('drinks:' + e.message); }
try { buildKiosk(); } catch (e) { bootErrors.push('kiosk:' + e.message); }
try { buildSmokeRoom(); } catch (e) { bootErrors.push('smoke:' + e.message); }
try { for (let i = 1; i <= SEAT_TOTAL; i++) buildSeat(i); } catch (e) { bootErrors.push('seats:' + e.message); }
try { applyAllSeatLocks(); } catch (e) { bootErrors.push('locks:' + e.message); }
try { flushInstances(); } catch (e) { bootErrors.push('inst:' + e.message); }
try { setupShadows(); } catch (e) { bootErrors.push('shadow:' + e.message); }

function clearAllEntities() {
  // v5: 고용 직원 캐릭터·이름표 제거 + 민원 초기화
  (S.staff || []).forEach(function (st) {
    try { if (st.tagMesh) scene.remove(st.tagMesh); if (st.group) scene.remove(st.group); } catch (e) {}
  });
  S.staff = [];
  S.complaints = [];
  // 좌석 손님 제거
  S.seats = W.seats;
  W.seats.forEach((seat) => {
    if (seat.customer) {
      scene.remove(seat.customer.group);
      seat.customer = null;
    }
    seat.state = 'empty';
    seat.order = null;
    seat.eatT = 0;
    seat.complaint = null;
    try { delete seat._claim; } catch (e) {}
    seat.dirtyGrp.visible = false;
    seat.monGlowMat.opacity = 0;
    seat._unlockFlashT = 0;
    hideVillainProps(seat);
  });
  try { if (Vil.active) closeVillainModal(false); } catch (e) {}
  S.angries = 0;
  // v6.0: 💨 먼지 뭉치 · 🚬 흡연실 활성 빌런/문/꽁초/흡연 손님 정리
  try {
    (S.dust || []).forEach(function (d) { setBubble('dust_' + d.id, null); try { if (d.mesh && d.mesh.parent) d.mesh.parent.remove(d.mesh); } catch (e) {} });
    S.dust = []; Dust.timer = 0; Dust.seq = 0;
  } catch (e) {}
  try { clearSmokeRoomRuntime(); } catch (e) {}
  S.boostT = 0;
  // 문 앞 손님
  S.guests.forEach((g) => { if (g.group) scene.remove(g.group); });
  S.guests = [];
  // 나가는 손님
  S.leavers.forEach((c) => { if (c.group) scene.remove(c.group); });
  S.leavers = [];
  // 주방
  W.burners.forEach((b) => {
    b.cooking = null; b.demoSteam = false;
    b.ringMat.color.setHex(0x4a2410);
    b.glowMat.opacity = 0;
    b.steam.material.opacity = 0;
    b.pot.position.y = 0.995;
    b.pot.rotation.z = 0;
  });
  for (let i = 0; i < 3; i++) removeTrayDish(i);
  // 버블
  Array.from(bubbles.keys()).forEach((k) => {
    if (k !== 'carry') setBubble(k, null);
  });
  setBubble('carry', null);
  // 알바 (v6.0: 쟁반 멀티 서빙 배열도 비움)
  albaCancel();
  alba.carryTray = [];
  alba.carry = null;
  alba.calmSeatId = null;
  alba.x = L.albaStart.x; alba.z = L.albaStart.z; alba.yaw = Math.PI;
  alba.group.position.set(alba.x, 0, alba.z);
  alba.group.rotation.y = alba.yaw;
  alba.group.visible = true;
  alba.refs.armL.rotation.x = -0.05; alba.refs.armR.rotation.x = 0.05;
  alba.refs.legL.rotation.x = 0; alba.refs.legR.rotation.x = 0;
}

/* ---------------------------------------------------------
   트레이 접시
   --------------------------------------------------------- */
function removeTrayDish(slot) {
  if (W.trayDish[slot]) {
    scene.remove(W.trayDish[slot]);
    W.trayDish[slot] = null;
  }
}

/* ---------------------------------------------------------
   손님(캐릭터) 이동 공통
   --------------------------------------------------------- */
function moveWalker(w, dt, speed, onArrive) {
  if (!w.path || w.path.length === 0) { if (onArrive) onArrive(); return true; }
  const wp = w.path[0];
  const dx = wp.x - w.x, dz = wp.z - w.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.05) { w.path.shift(); return false; }
  const stepLen = Math.min(d, speed * dt);
  w.x += (dx / d) * stepLen; w.z += (dz / d) * stepLen;
  w.yaw = Math.atan2(dx, dz);
  w.phase += dt * 10;
  return false;
}
function animateWalker(c, dt, moving) {
  const refs = c.refs;
  c.group.position.set(c.x, 0, c.z);
  c.group.rotation.y = angleLerp(c.group.rotation.y, c.yaw || 0, dt * 12);
  if (moving) {
    const sw = Math.sin(c.phase);
    refs.legL.rotation.x = sw * 0.7; refs.legR.rotation.x = -sw * 0.7;
    refs.armL.rotation.x = -sw * 0.6; refs.armR.rotation.x = sw * 0.6;
    c.group.position.y = Math.abs(sw) * 0.04;
  }
}
function poseSeated(c, seat) {
  const refs = c.refs;
  c.yaw = Math.PI; // 책상(-z) 쪽을 바라보고 앉음
  c.group.position.set(seat.x, SEAT_Y, seat.z);
  c.group.rotation.y = c.yaw;
  refs.legL.rotation.x = -1.45; refs.legR.rotation.x = -1.45;
  refs.armL.rotation.x = -0.55; refs.armR.rotation.x = -0.55;
}

/* ---------------------------------------------------------
   문 앞 손님 (신분증 검사 대기)
   --------------------------------------------------------- */
function spawnGuest(opts) {
  const cfg = S.cfg;
  const used = {};
  S.guests.forEach((g) => { used[g.slot] = true; });
  let slot = -1;
  for (let i = 0; i < L.guestSpots.length; i++) if (!used[i]) { slot = i; break; }
  if (slot < 0) return;
  const data = makeGuestData(cfg, opts || undefined);
  const group = buildChar(data.look, data.lookOpts || {});
  if (data.kid) { try { group.scale.setScalar(KID_SCALE); } catch (e) {} }   // v6.0 (#15651): 잼민이 손님 — 작은 체형!
  scene.add(group);
  const sp = L.guestSpots[slot];
  const guest = {
    id: ++S.guestSeq, slot, data, group, refs: group.userData.refs,
    x: L.doorSpawn.x, z: L.doorSpawn.z, yaw: Math.PI, phase: rnd(0, 6), path: findPath(L.doorSpawn.x, L.doorSpawn.z, sp.x, sp.z),
    state: 'walking', patience: cfg.guestPatience || 42, maxPatience: cfg.guestPatience || 42, free: !S.night
  };
  group.position.set(guest.x, 0, guest.z);
  guest.hit = addHitbox(group, 0.72, 1.55, 0.72, 0, 0.85, 0, { kind: 'guest', guestId: guest.id });
  S.guests.push(guest);
  S.stats.guests++;
  Sound.doorBell();
  // 22:00 전(18:00~21:59)은 자유입장! 신분증 검사 없이 바로 들어가 키오스크 결제 후 착석
  if (guest.free) spawnFloat('🎮 자유입장!', [guest.x, 1.72, guest.z], '#9fe8ff', 0.9);
}
/* =========================================================
   v6.0.6: 🚪 퇴장은 무조건 '진짜 정문(입구)'으로만!
   - v6.0의 퇴장 경로는 목표가 (0, 8.35)~(0, 8.95) = 흡연실 문 앞 복도였고 그 자리에서 씬에서 사라져
     "사람들이 자꾸 흡연실을 출구로 쓰는" 버그가 있었습니다.
   - 이제 모든 퇴장(손님·빌런·퇴실자·미성년 흡연 적발)은 exitPathFrom() 하나만 사용:
       A* 경로 → 정문 안쪽 L.doorSpawn(-5.03, 10.4) → 정문 문턱 EXIT_OUT(-5.035, 10.82)
   - 소멸(despawn)은 정문 출구 영역(exitZoneNear) 안에서만 허용! 흡연실·복도·매장 안에서 사라지는 일 0건.
   ========================================================= */
const EXIT_OUT = { x: L.door.cx, z: L.doorZ - 0.04 };   // 정문 문턱 바로 앞 (z 10.82)
function exitZoneNear(x, z) {
  return x > L.door.x0 - 0.25 && x < L.door.x1 + 0.25 && z > L.doorSpawn.z - 0.45 && z < L.doorZ + 0.30;
}
function exitPathFrom(x, z) {
  const raw = findPath(x, z, L.doorSpawn.x, L.doorSpawn.z);
  raw.push({ x: L.doorSpawn.x, z: L.doorSpawn.z });
  raw.push({ x: EXIT_OUT.x, z: EXIT_OUT.z });
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    const last = out[out.length - 1];
    if (!last || Math.hypot(last.x - raw[i].x, last.z - raw[i].z) > 0.04) out.push({ x: raw[i].x, z: raw[i].z });
  }
  return out;
}
function sendGuestAway(g) {
  g.state = 'leaving';
  g.path = exitPathFrom(g.x, g.z);      // v6.0.6: 흡연실 쪽 (0, 6.75) → 진짜 정문으로!
  g._leaveRetries = 0;
  setBubble('guest_' + g.id, null);
}
function guestTap(g) {
  if (S.modal || S.mode !== 'playing') return;
  if (g.state === 'passed') { toast(g.free ? '😊 자유입장한 손님이에요! 빈자리를 기다리는 중' : '💳 이미 신분증 통과! 빈자리를 기다리는 중', '', 1000); return; }
  if (g.state !== 'waiting') { toast('👀 손님이 걸어오는 중...', '', 900); return; }
  if (!nearGuest(g)) { toast('🪪 문 앞 손님에게 가까이 걸어가서 검사하세요!', '', 1100); return; }
  Sound.tap();
  openIDModal(g, 'door');
}
function updateGuests(dt) {
  for (let i = S.guests.length - 1; i >= 0; i--) {
    const g = S.guests[i];
    if (g.state === 'walking') {
      const done = moveWalker(g, dt, 1.75);
      animateWalker(g, dt, !done);
      if (done) {
        g.yaw = Math.PI; g.path = [];
        if (g.free) { g.state = 'passed'; g.patience = S.cfg.passedPatience || 48; trySeatPassedGuests(); }
        else g.state = 'waiting';
      }
    } else if (g.state === 'leaving') {
      const done = moveWalker(g, dt, 2.0);
      animateWalker(g, dt, !done);
      if (done) {
        // v6.0.6: 정문 출구 영역에서만 소멸! (흡연실·복도 등 다른 곳이면 정문으로 재경로)
        if (exitZoneNear(g.x, g.z)) { scene.remove(g.group); S.guests.splice(i, 1); }
        else {
          g._leaveRetries = (g._leaveRetries || 0) + 1;
          if (g._leaveRetries > 4) { g.x = EXIT_OUT.x; g.z = EXIT_OUT.z; try { g.group.position.set(g.x, 0, g.z); } catch (e) {} scene.remove(g.group); S.guests.splice(i, 1); }
          else g.path = exitPathFrom(g.x, g.z);
        }
      }
    } else if (g.state === 'waiting' || g.state === 'passed') {
      // 대기 모션
      g.phase += dt * 2.4;
      g.group.position.set(g.x, Math.sin(g.phase) * 0.02, g.z);
      g.group.rotation.y = angleLerp(g.group.rotation.y, g.state === 'passed' ? Math.PI * 0.85 : Math.PI, dt * 6);
      g.refs.armL.rotation.x = lerp(g.refs.armL.rotation.x, -0.05, dt * 8);
      g.refs.armR.rotation.x = lerp(g.refs.armR.rotation.x, 0.05, dt * 8);
      g.refs.legL.rotation.x = lerp(g.refs.legL.rotation.x, 0, dt * 8);
      g.refs.legR.rotation.x = lerp(g.refs.legR.rotation.x, 0, dt * 8);
      g.patience -= dt;
      if (g.patience <= 0) {
        if (g.state === 'waiting') { toast('🚶 기다리다 지친 손님이 떠났어요', '', 1200); addUnhappy('guest_left'); }   // v6.0.2 (#15931): 나가는 손님 누적 압박
        sendGuestAway(g);
      }
    }
  }
}

/* =========================================================
   v6.0 (#15651): 안전 워치독 — 입구/키오스크 유령·고착 NPC 자동 복구!
   - 걷기 12초 초과 손님 → 목적지로 스냅
   - 빈자리 대기 22초 초과 → 조용히 퇴장(입구 슬롯 반환)
   - 'entering'(키오스크/통로) 14초 초과 → 좌석으로 스냅 착석
   - 'leaving' 15초 초과 → 씬에서 제거
   ========================================================= */
let _wdT = 0;
function updateWatchdog(dt) {
  if (S.mode !== 'playing' || S.modal) return;
  _wdT -= dt;
  if (_wdT > 0) return;
  _wdT = 1.0;
  try { trySeatPassedGuests(); } catch (e) {}
  // a) 입구 손님
  for (let i = S.guests.length - 1; i >= 0; i--) {
    const g = S.guests[i];
    if (g.state === 'walking') {
      g._age = (g._age || 0) + 1;
      if (g._age >= 12) {
        g._age = 0;
        const sp = L.guestSpots[g.slot] || L.guestSpots[0];
        g.x = sp.x; g.z = sp.z; g.path = []; g.yaw = Math.PI;
        g.state = g.free ? 'passed' : 'waiting';
        if (g.free) { g.patience = S.cfg.passedPatience || 30; trySeatPassedGuests(); }
      }
    } else if (g.state === 'passed') {
      g._age = (g._age || 0) + 1;
      if (g._age >= 22) { g._age = 0; toast('🚶 기다리다 지친 손님이 떠났어요', '', 900); sendGuestAway(g); }
    } else { g._age = 0; }
  }
  // b) 입장 중 고착(키오스크·통로에서 가만히) → 좌석으로 스냅 착석
  for (let i = 0; i < W.seats.length; i++) {
    const seat = W.seats[i], c = seat.customer;
    if (!c || seat.state !== 'entering') continue;
    c._enterAge = (c._enterAge || 0) + 1;
    if (c._enterAge >= 14) {
      c._enterAge = 0; c.path = []; c.kioskT = 0; c.kioskDone = true;
      c.x = seat.x; c.z = seat.z; poseSeated(c, seat);
      seat.state = 'seated';
      c.stayT = rnd(S.cfg.stayMin, S.cfg.stayMax); c.stayMax = c.stayT;
      c.ordersLeft = rndInt(1, 2); c.willOrder = true; c.orderWait = S.cfg.orderWaitBefore(); c.phase = 0;
      if (S.night && c.preNight && !c.check) assignSeatCheck(seat);
      if (c._pendingVillain) startPendingVillain(seat);
      spawnFloat('🪑 자리 도착!', [seat.x, 1.6, seat.z], '#9fe8ff', 0.9);
    }
  }
  // c) 퇴장 중 고착 제거 — v6.0.6: 정문 출구 영역에서만 제거! 정문 밖(흡연실·복도·매장)에서 소멸 0건
  for (let i = S.leavers.length - 1; i >= 0; i--) {
    const c = S.leavers[i];
    c._leaveAge = (c._leaveAge || 0) + 1;
    if (c._leaveAge < 15) continue;
    if (exitZoneNear(c.x, c.z)) { try { scene.remove(c.group); } catch (e) {} S.leavers.splice(i, 1); continue; }
    if (c._leaveAge >= 30) {
      // 30초 넘게 정문 밖에서 고착 → 정문 문턱으로 스냅 후 제거 (정문에서만 소멸!)
      c.x = EXIT_OUT.x; c.z = EXIT_OUT.z; try { if (c.group) c.group.position.set(c.x, 0, c.z); } catch (e) {}
      try { scene.remove(c.group); } catch (e) {}
      S.leavers.splice(i, 1); continue;
    }
    c.path = exitPathFrom(c.x, c.z);   // 정문으로 재경로
  }
  // d) 빈자리 대기(passed)가 있는데 열린 빈 좌석이 생겼다면 즉시 착석
  let hasPassed = false;
  for (let i = 0; i < S.guests.length; i++) if (S.guests[i].state === 'passed') { hasPassed = true; break; }
  if (hasPassed) trySeatPassedGuests();
}

/* ---------------------------------------------------------
   좌석 손님 등장 / 퇴장
   --------------------------------------------------------- */
function trySeatPassedGuests() {
  let guard = 0;
  while (guard++ < 6) {
    const idx = S.guests.findIndex((g) => g.state === 'passed');
    if (idx < 0) break;
    const seat = S.seats.find((s) => s.state === 'empty' && Unlock.isOpen(s.id));
    if (!seat) break;
    const g = S.guests[idx];
    S.guests.splice(idx, 1);
    setBubble('guest_' + g.id, null);
    spawnCustomerAtSeat(seat, g);
  }
}
function spawnCustomerAtSeat(seat, guest) {
  const cust = {
    id: ++S.custSeq, seat, look: guest.look || guest.data.look, data: guest.data || guest,
    group: guest.group, refs: guest.refs,
    family: (guest.data && guest.data.family) || 'base',
    state: 'entering', x: guest.x, z: guest.z, yaw: Math.PI, phase: rnd(0, 6),
    path: [], orderWait: 0, angry: null, eatT: 0, bobT: rnd(0, 6), check: null,
    stayT: 0, stayMax: 0, ordersLeft: 0, ordersTotal: 0, complaintsTotal: 0, villainActsTotal: 0, willOrder: false,
    preNight: !S.night, kioskDone: !guest.free || !!guest._walkIn, kioskT: 0,
    complainTimer: S.cfg.complainFirst(), _eatFxT: 0,
    _pendingVillain: guest._pendingVillain || null,
    _enterSpeed: guest._walkIn ? 2.9 : 0
  };
  if (guest.hit && guest.hit.parent) guest.hit.parent.remove(guest.hit);
  // 22:00 전 자유입장 손님은 입구 키오스크에서 잠깐 결제 연출 후 자리로 걸어간다
  let route;
  if (guest.free && !guest._walkIn) {
    const kp = L.kioskRoute;
    route = findPath(cust.x, cust.z, kp.x, kp.z);
    route.push({ x: kp.x, z: kp.z, kiosk: true });
    route = route.concat(findPath(kp.x, kp.z, seat.sx, seat.sz));
  } else {
    route = findPath(guest.x, guest.z, seat.sx, seat.sz);
  }
  route.push({ x: seat.x, z: seat.z });
  // v6.0 (#15651): 연속 중복 웨이포인트 제거 — 키오스크 앞에서 멈칫·고착하는 문제 방지!
  const _cleanRoute = [];
  route.forEach(function (p) {
    const last = _cleanRoute[_cleanRoute.length - 1];
    if (!last) { _cleanRoute.push(p); return; }
    if (Math.hypot(last.x - p.x, last.z - p.z) <= 0.06) { if (p.kiosk) last.kiosk = true; return; }
    _cleanRoute.push(p);
  });
  if (_cleanRoute.length) { const f0 = _cleanRoute[0]; if (f0.kiosk && Math.hypot(cust.x - f0.x, cust.z - f0.z) > 0.3) f0.kiosk = false; }
  cust.path = _cleanRoute;
  cust._enterAge = 0;
  seat.customer = cust;
  seat.state = 'entering';
  seat.order = null;
  seat.dirtyGrp.visible = false;
  Sound.ui();
}
function startLeaving(seat, reason, exitDoor) {
  const c = seat.customer;
  if (!c) return;
  // v6.0.4: 미완료 주문·민원이 여러 개(빌런 손님 2개)일 수 있으니 전부 정리
  try { seatOutstandingOrders(seat).forEach(function (o) { cancelOrder(o); }); } catch (e) {}
  clearSeatComplaints(seat);
  if (c._mgrClaim) { c._mgrClaim = null; }
  seat.customer = null;
  seat.state = 'dirty';
  seat.dirtyGrp.visible = true;
  seat.dirtyT = (S.cfg && S.cfg.dirtyAuto) ? S.cfg.dirtyAuto : 18;   // v6.0 (#15651): 자동 정리 타이머
  seat.order = null;
  c.state = 'leaving';
  if (c.angry) { c.angry = null; S.angries = Math.max(0, S.angries - 1); }
  if (c.villain) { c.villain = null; S.angries = Math.max(0, S.angries - 1); hideVillainProps(seat); try { if (Vil.active && Vil.seat === seat) closeVillainModal(false); } catch (e) {} }
  c.check = null;
  setCharFace(c, 'normal');
  // v6.0.6: 🚪 퇴장은 무조건 진짜 정문(입구)으로만! (기존 else 경로가 흡연실 문 앞 (0,8.35)→(0,8.95)로 가서 흡연실을 출구로 썼음)
  c.path = exitPathFrom(c.x, c.z);
  c._leaveRetries = 0;
  if (exitDoor) c.leaveSpeed = 2.85;   // v5.5.1: 🥷 몰래 들어온 잼민이 — 입구(문) 쪽으로 쪼르르 걸어 나가 퇴장!
  S.leavers.push(c);
}
function updateLeavers(dt) {
  for (let i = S.leavers.length - 1; i >= 0; i--) {
    const c = S.leavers[i];
    const done = moveWalker(c, dt, c.leaveSpeed || 2.3);
    animateWalker(c, dt, !done);
    if (!done) continue;
    // v6.0.6: despawn 안전장치 — 정문 출구 영역에서만 씬에서 제거! 아니면 정문으로 재경로.
    if (exitZoneNear(c.x, c.z)) { scene.remove(c.group); S.leavers.splice(i, 1); }
    else {
      c._leaveRetries = (c._leaveRetries || 0) + 1;
      if (c._leaveRetries > 4) {   // 그래도 못 나가면 정문 문턱으로 스냅 후 제거 (정문 밖 소멸 금지)
        c.x = EXIT_OUT.x; c.z = EXIT_OUT.z; try { if (c.group) c.group.position.set(c.x, 0, c.z); } catch (e) {}
        scene.remove(c.group); S.leavers.splice(i, 1);
      } else c.path = exitPathFrom(c.x, c.z);
    }
  }
}

/* =========================================================
   v5: 카운터 POS 대기열 (주문 + 민원) · 손님 민원 · 직원 고용/출근
   ========================================================= */
/* =========================================================
   v6.0.4 (#16020) 🧾 한 손님(좌석)당 상한 — 은섭 확정 규칙!
     · 일반 손님 : 음식 주문 1개 · 민원 1개 · 빌런짓 0개
     · 빌런 손님 : 음식 주문 2개 · 민원 2개 · 빌런짓 1개
       (빌런 손님 = 지금 빌런/진상 상태이거나 빌런 패밀리 유형으로 지정된 손님)
   - '미완료 개수'는 실제 S.orders / S.complaints(queued) / 활성 villain·angry 기준으로 센다.
   - 모든 생성 경로(startOrder · issueComplaint · spawnVillainAt · 워크인)는 이 헬퍼 하나만 본다.
   ========================================================= */
const SEAT_CAPS = {
  normal: { orders: 1, complaints: 1, villainActs: 0 },
  villain: { orders: 2, complaints: 2, villainActs: 1 }
};
function isVillainGuest(c) {
  if (!c) return false;
  return !!(c.angry || c.villain || c.villainFamily);
}
function seatOfArg(seatOrId) {
  if (seatOrId === null || seatOrId === undefined) return null;
  if (typeof seatOrId === 'number') return S.seats[seatOrId - 1] || null;
  if (seatOrId.customer !== undefined) return seatOrId;
  return null;
}
function seatCaps(seatOrId) {
  const seat = seatOfArg(seatOrId);
  return (seat && isVillainGuest(seat.customer)) ? SEAT_CAPS.villain : SEAT_CAPS.normal;
}
function seatOutstandingOrders(seatOrId) {
  const seat = seatOfArg(seatOrId);
  const out = [];
  if (!seat) return out;
  for (let i = 0; i < S.orders.length; i++) {
    const o = S.orders[i];
    if (o.seatId === seat.id && o.status !== 'done' && o.status !== 'dead') out.push(o);
  }
  return out;
}
function seatOldestOutstandingOrder(seatOrId) {
  const list = seatOutstandingOrders(seatOrId);
  return list.length ? list[0] : null;
}
function seatOrderCount(seatOrId) { return seatOutstandingOrders(seatOrId).length; }
function seatQueuedComplaints(seatOrId) {
  const seat = seatOfArg(seatOrId);
  const out = [];
  if (!seat) return out;
  for (let i = 0; i < S.complaints.length; i++) {
    const cp = S.complaints[i];
    if (cp.seatId === seat.id && cp.status === 'queued') out.push(cp);
  }
  return out;
}
function seatComplaintCount(seatOrId) { return seatQueuedComplaints(seatOrId).length; }
function seatVillainActCount(seatOrId) {
  const seat = seatOfArg(seatOrId);
  const c = seat && seat.customer;
  if (!c) return 0;
  return (c.angry ? 1 : 0) + (c.villain ? 1 : 0);
}
function seatCapInfo(seatOrId) {
  const seat = seatOfArg(seatOrId);
  const c = seat && seat.customer;
  return {
    seatId: seat ? seat.id : null, villainGuest: isVillainGuest(c), family: c ? customerFamilyOf(c) : null,
    caps: seatCaps(seat), orders: seatOrderCount(seat), complaints: seatComplaintCount(seat), villainActs: seatVillainActCount(seat),
    totals: c ? { orders: c.ordersTotal || 0, complaints: c.complaintsTotal || 0, villainActs: c.villainActsTotal || 0 } : null,
    isKid: !!(c && c.data && c.data.kid), scale: (c && c.group && c.group.scale) ? +c.group.scale.x.toFixed(3) : null
  };
}
// 동시 상한(미완료 개수) + 방문당 총량 상한을 함께 확인
function canAddOrderForSeat(seatOrId) {
  const seat = seatOfArg(seatOrId), c = seat && seat.customer;
  if (!c) return false;
  const caps = seatCaps(seat);
  return seatOrderCount(seat) < caps.orders && (c.ordersTotal || 0) < caps.orders;
}
function canAddComplaintForSeat(seatOrId) {
  const seat = seatOfArg(seatOrId), c = seat && seat.customer;
  if (!c) return false;
  const caps = seatCaps(seat);
  return seatComplaintCount(seat) < caps.complaints && (c.complaintsTotal || 0) < caps.complaints;
}
function canAddVillainActForSeat(seatOrId) {
  const seat = seatOfArg(seatOrId), c = seat && seat.customer;
  if (!c) return false;
  return seatVillainActCount(seat) < SEAT_CAPS.villain.villainActs && (c.villainActsTotal || 0) < SEAT_CAPS.villain.villainActs;
}
function syncSeatComplaint(seat) {
  if (!seat) return null;
  const q = seatQueuedComplaints(seat);
  if (!q.length) seat.complaint = null;
  else if (!seat.complaint || seat.complaint.status !== 'queued' || q.indexOf(seat.complaint) < 0) seat.complaint = q[0];
  return seat.complaint;
}
function clearSeatComplaints(seat) {
  if (!seat) return;
  for (let i = S.complaints.length - 1; i >= 0; i--) {
    const cp = S.complaints[i];
    if (cp.seatId === seat.id) { cp.status = 'gone'; S.complaints.splice(i, 1); }
  }
  if (seat.complaint) seat.complaint.status = 'gone';
  seat.complaint = null;
}
function seatHasOutstandingOrder(seat, o) {
  return !!(seat && o && o.seatId === seat.id && o.status !== 'done' && o.status !== 'dead' && S.orders.indexOf(o) >= 0);
}
function customerFamilyOf(c) {
  if (!c) return null;
  if (c.data && c.data.family) return c.data.family;
  if (c.data && c.data.kid) return 'kid';
  return 'base';
}
function applyCustomerIdentityScale(c) {
  try { if (c && c.group && c.group.scale) c.group.scale.setScalar((c.data && c.data.kid) ? KID_SCALE : 1); } catch (e) {}
}
/* v6.0.4 (#16010): 입장 때 정해진 가족 유형과 같은 패밀리의 빌런짓만 허용 */
function seatCanDoVillainKind(seat, kind, opts) {
  const c = seat && seat.customer;
  if (!c) return false;
  const fam = VILLAIN_FAMILY[kind] || (VILLAIN_DEFS[kind] && VILLAIN_DEFS[kind].family) || 'base';
  if (customerFamilyOf(c) !== fam) return false;
  // 🥷 몰래 들어온 잼민이(sneak)는 입장 때부터 비니+꼬마 모습으로 들어온 잠입 전용 — 일반 잼민이 손님에게 sneak을 붙이지 않는다
  if (kind === 'running_kid' && opts && opts.sneak && !(c.data && c.data.sneak)) return false;
  return true;
}
/* v6.0.4: 문으로 걸어 들어온 빌런 침입자가 자리에 앉는 순간 빌런짓 시작 */
function startPendingVillain(seat) {
  const c = seat && seat.customer;
  if (!c || !c._pendingVillain) return null;
  const pv = c._pendingVillain;
  c._pendingVillain = null;
  c.stayT = rnd(S.cfg.stayMin, S.cfg.stayMax); c.stayMax = c.stayT;
  c.ordersLeft = rndInt(1, 2); c.willOrder = true; c.orderWait = rnd(6, 12);
  c.complainTimer = S.cfg.complainFirst();
  if (S.angries >= S.cfg.maxAngry) { c.willOrder = false; return null; }   // 한도 초과 시 일반 손님으로
  return spawnVillainAt(pv.kind, seat, pv);
}
function queuedComplaints() { return S.complaints.filter(function (c) { return c.status === 'queued'; }); }
// 카운터 POS 대기열: 주문(queued) + 민원(queued) 도착순 합본
function posQueue() {
  const list = [];
  for (let i = 0; i < S.orders.length; i++) {
    const o = S.orders[i];
    if (o.status !== 'queued') continue;
    list.push({ kind: 'order', id: o.id, order: o, seatId: o.seatId, label: o.item.name, icon: o.item.icon, t0: o.t0 || 0, patience: o.patience, patienceMax: o.patienceMax });
  }
  for (let i = 0; i < S.complaints.length; i++) {
    const c = S.complaints[i];
    if (c.status !== 'queued') continue;
    list.push({ kind: 'complaint', id: 100000 + c.id, complaint: c, seatId: c.seatId, label: c.label, icon: c.icon, t0: c.t0 || 0, patience: c.patience, patienceMax: c.patienceMax });
  }
  list.sort(function (a, b) { return (a.t0 - b.t0) || (a.id - b.id); });
  return list;
}

/* ---------- 손님 민원 접수 ---------- */
function issueComplaint(seat) {
  const c = seat && seat.customer;
  if (!c) return null;
  // v6.0.4: 손님당 민원 상한 — 일반 1개 · 빌런 2개 (미완료 민원 개수 기준 + 방문당 총량)
  //   빌런 손님은 빌런짓(활성 villain/angry)과 별개 축이므로 민원도 최대 2개까지 허용!
  if (!canAddComplaintForSeat(seat)) return null;
  const def = pickComplaintDef();   // v5.6: 타임존별 민원 가중치 (잼민이 타임 = 소음 민원 ↑)
  const label = (typeof def.label === 'function') ? def.label() : def.label;
  const comp = {
    id: ++S.complainSeq, seatId: seat.id, custId: c.id, type: def.id, icon: def.icon, label: label, solve: def.solve, tip: def.tip,
    patience: S.cfg.complainPatience, patienceMax: S.cfg.complainPatience, t0: S.time, status: 'queued'
  };
  c.complaintsTotal = (c.complaintsTotal || 0) + 1;
  if (!seat.complaint || seat.complaint.status !== 'queued') seat.complaint = comp;
  S.complaints.push(comp);
  S.posNewT = 1.8;
  alba.surpriseT = 0.4;
  try { Sound.complaint(); } catch (e) {}
  toast('🚨 민원 접수! [' + seat.id + '번석] ' + label, 'bad', 1800);
  spawnFloat('🚨 민원접수!', [L.monX, 1.92, L.monComplaintZ], '#ff7b88', 1.1);
  updatePosUi();
  return comp;
}
function dropComplaintItem(comp) {
  const i = S.complaints.indexOf(comp);
  if (i >= 0) S.complaints.splice(i, 1);
}
function resolveComplaint(cid, by, opts) {
  const comp = S.complaints.find(function (c) { return c.id === cid && c.status === 'queued'; });
  if (!comp) return false;
  const seat = S.seats[comp.seatId - 1];
  if (!seat || !seat.customer || seat.customer.angry || seat.customer.villain) {
    comp.status = 'gone'; if (seat && seat.complaint === comp) seat.complaint = null; dropComplaintItem(comp); if (seat) syncSeatComplaint(seat); return false;
  }
  comp.status = 'done';
  if (seat.complaint === comp) seat.complaint = null;
  dropComplaintItem(comp);
  syncSeatComplaint(seat);
  S.stats.complaints = (S.stats.complaints || 0) + 1;
  const tip = comp.tip || 600;
  // v5.2: 알바가 직접 수리 미니게임으로 해결하면 — 콤보 + 무실수 보너스 팁!
  let bonus = 0, comboBonus = 0, cmsg = '';
  if (opts && opts.player) {
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
    if (S.combo >= 2) comboBonus = Math.min(1500, (S.combo - 1) * 200);
    if (opts.clean) bonus = 300;
    updateComboHud();
    if (opts.clean) cmsg += ' · ⭐ 무실수 보너스 +₩300';
    if (comboBonus) cmsg += ' · 🔥 ' + S.combo + '콤보 +₩' + comboBonus.toLocaleString('en-US');
  }
  const total = tip + bonus + comboBonus;
  S.tips += total; S.stats.complaintTip = (S.stats.complaintTip || 0) + total;
  try { Sound.resolve(); } catch (e) {}
  flash('green', 0.4);
  spawnFloat('🛠️ 민원 해결! +₩' + total.toLocaleString('en-US'), [seat.x, 1.9, seat.z], '#7dffc4', 1.15);
  // 멘탈 방어: 민원 3건 해결할 때마다 멘탈 +1 (최대까지)
  let mentalMsg = '';
  if (S.mental < S.mentalMax && S.stats.complaints % 3 === 0) { S.mental++; updateHeartsHud(true); mentalMsg = ' · ❤️ 멘탈 +1'; }
  toast((by ? '🤖 ' + by.tag + ' 민원 해결! ' : '✅ ') + seat.id + '번 민원 해결! ' + comp.solve + ' +₩' + total.toLocaleString('en-US') + cmsg + mentalMsg, 'good', 1700);
  if (seat.customer) seat.customer.complainTimer = S.cfg.complainEvery();
  updateMoneyHud(); updatePosUi();
  return true;
}
function complaintTimeout(comp) {
  comp.status = 'missed';
  const seat = S.seats[comp.seatId - 1];
  if (seat && seat.complaint === comp) seat.complaint = null;
  dropComplaintItem(comp);
  if (seat) syncSeatComplaint(seat);
  S.stats.complaintMissed = (S.stats.complaintMissed || 0) + 1;
  S.combo = 0; updateComboHud();
  try { Sound.fail(); } catch (e) {}
  flash('red', 0.7); shakeStage();
  toast('😡 ' + comp.seatId + '번 민원 방치! ("' + comp.label + '") 멘탈 -1', 'bad', 1900);
  spawnFloat('🚨 민원 방치!', [seat ? seat.x : 0, 1.9, seat ? seat.z : 0], '#ff7b88', 1.15);
  const c = seat && seat.customer;
  if (c) {
    setCharFace(c, 'angry');
    c.complainTimer = S.cfg.complainEvery();
    const cc = c;
    setTimeout(function () { try { if (cc && !cc.angry && cc.seat && cc.seat.customer === cc) setCharFace(cc, 'normal'); } catch (e) {} }, 1400);
  }
  loseMental(1);
  addUnhappy('complaint_timeout');
}
function updateComplaints(dt) {
  for (let i = S.complaints.length - 1; i >= 0; i--) {
    const comp = S.complaints[i];
    if (comp.status !== 'queued') { S.complaints.splice(i, 1); continue; }
    const seat = S.seats[comp.seatId - 1];
    if (!seat || !seat.customer) { comp.status = 'gone'; if (seat && seat.complaint === comp) seat.complaint = null; S.complaints.splice(i, 1); if (seat) syncSeatComplaint(seat); continue; }
    comp.patience -= dt;
    if (comp.patience <= 0) complaintTimeout(comp);
  }
  // v6.0.2 (#15931): 해결 안 된 민원이 4건 이상으로 18~22초 지속 → "😵 민원이 폭주했어요! 멘탈 -1" (타이머 리셋)
  const qn = S.complaints.filter(function (c) { return c.status === 'queued'; }).length;
  if (qn >= 4) {
    S.stressT = (S.stressT || 0) + dt;
    if (S.stressT >= (S.stressNeed || 20)) {
      S.stressT = 0; S.stressNeed = rnd(18, 22);
      try { toast('😵 민원이 폭주했어요! 멘탈 -1', 'bad', 2400); } catch (e) {}
      try { flash('red', 0.8); shakeStage(); } catch (e) {}
      try { spawnFloat('😵 민원 폭주!', [L.monX, 2.0, L.monComplaintZ], '#ff7b88', 1.2); } catch (e) {}
      loseMental(1);
    }
  } else {
    S.stressT = 0;
  }
}
// 민원 해결하러 달려가기 (v5.2: 자동 이동 없음 — POS에서 대상만 지정하고 직접 걸어가서 수리!)
function complaintTap(comp) {
  if (S.mode !== 'playing' || S.modal) return;
  const c = (typeof comp === 'number') ? S.complaints.find(function (x) { return x.id === comp; }) : comp;
  if (!c || c.status !== 'queued') { toast('✅ 이미 해결된 민원이에요!', '', 1000); return; }
  const seat = S.seats[c.seatId - 1];
  if (!seat || !seat.customer) { toast('👀 손님이 이미 나갔어요!', '', 1000); return; }
  try { Sound.tap(); } catch (e) {}
  S.repairPick = c.id;
  toast('📍 ' + seat.id + '번석으로 걸어가서 우하단 🛠️ 수리 버튼! (' + c.icon + ' ' + c.label + ')', 'gold', 1700);
}

/* ---------- 카운터 POS 드로어 UI ---------- */
let posDrawerOpen = false, _posDrawerSig = '', _posWalletShown = -1;
function posDrawerIsOpen() { return posDrawerOpen; }
function openPosDrawer() {
  if (S.mode !== 'playing') return;
  posDrawerOpen = true; _posDrawerSig = '__force__';
  const d = $('pos-drawer'); if (d) d.classList.remove('hidden');
  renderPosDrawer();
  try { Sound.ui(); } catch (e) {}
}
function closePosDrawer() {
  posDrawerOpen = false; _posDrawerSig = '';
  const d = $('pos-drawer'); if (d) d.classList.add('hidden');
}
function renderPosDrawer(q) {
  q = q || posQueue();
  const sig = q.map(function (it) { return it.kind + ':' + it.id + ':' + it.seatId; }).join(',');
  if (sig === _posDrawerSig) { tickPosWait(q); return; }
  _posDrawerSig = sig;
  const listEl = $('posd-list'); if (!listEl) return;
  const on = q.filter(function (x) { return x.kind === 'order'; }).length, cn = q.length - on;
  const sub = $('posd-sub');
  if (sub) sub.textContent = q.length ? ('주문 ' + on + '건 · 민원 ' + cn + '건') : '대기 없음';
  if (!q.length) {
    listEl.innerHTML = '<div class="posd-empty">📭 대기 중인 주문·민원이 없어요!<br><span>손님이 주문하거나 민원을 걸면 카운터로 딱딱 들어와요.</span></div>';
    return;
  }
  let html = '';
  q.forEach(function (it) {
    if (it.kind === 'order') {
      html += '<div class="posd-item order" data-oid="' + it.order.id + '">' +
        '<span class="pi-badge order">주문</span>' +
        '<div class="pi-main"><div class="pi-title"><b class="pi-seat">' + it.seatId + '번석</b> ' + it.icon + ' ' + it.label + '</div>' +
        '<div class="pi-sub"><span class="pi-wait">⏱ 0초 대기</span></div></div>' +
        '<button class="pi-btn cook" type="button" data-act="cook" data-oid="' + it.order.id + '">🍳 조리 선택</button></div>';
    } else {
      const cp = it.complaint;
      html += '<div class="posd-item complaint" data-cid="' + cp.id + '">' +
        '<span class="pi-badge complaint">민원</span>' +
        '<div class="pi-main"><div class="pi-title"><b class="pi-seat">' + it.seatId + '번석</b> ' + it.icon + ' ' + it.label + '</div>' +
        '<div class="pi-sub"><span class="pi-wait">⏱ 0초 대기</span> · ' + cp.solve + ' · 보너스 +' + fmtWon(cp.tip) + '</div></div>' +
        '<button class="pi-btn resolve" type="button" data-act="resolve" data-cid="' + cp.id + '">🛠️ 수리 위치</button></div>';
    }
  });
  listEl.innerHTML = html;
  tickPosWait(q);
}
function tickPosWait(q) {
  const listEl = $('posd-list'); if (!listEl) return;
  const rows = listEl.querySelectorAll('.posd-item');
  for (let i = 0; i < rows.length && i < q.length; i++) {
    const it = q[i];
    const wait = Math.max(0, S.time - (it.t0 || 0));
    const ratio = clamp(it.patience / it.patienceMax, 0, 1);
    const sp = rows[i].querySelector('.pi-wait');
    const txt = '⏱ ' + wait.toFixed(0) + '초 대기 · 인내심 ' + Math.round(ratio * 100) + '%';
    if (sp && sp.textContent !== txt) sp.textContent = txt;
    rows[i].classList.toggle('urgent', ratio < 0.34);
  }
}
function posTick(dt) {
  if (S.posNewT > 0) S.posNewT = Math.max(0, S.posNewT - dt);
  updatePosUi();
  try { refreshUseBar(); } catch (e) {}
  try { updateCarryHud(); } catch (e) {}
  if (posDrawerOpen) renderPosDrawer();
}
function updatePosUi() {
  const q = posQueue();
  const orderN = q.filter(function (x) { return x.kind === 'order'; }).length;
  const compN = q.length - orderN;
  const bar = $('pos-bar');
  if (bar) {
    bar.classList.toggle('has-order', orderN > 0);
    bar.classList.toggle('has-comp', compN > 0);
    bar.classList.toggle('comp-alert', compN >= 4);   // v6.0.2 (#15931): 민원 4건 이상 → 빨간 경고!
    bar.classList.toggle('flash', S.posNewT > 0);
  }
  const cnt = $('pos-count');
  if (cnt) {
    const txt = q.length === 0 ? '주문·민원 0건' : (compN && orderN ? '주문 ' + orderN + ' · 민원 ' + compN : (compN ? (compN >= 4 ? '🚨 민원 폭주! ' + compN + '건' : '민원 ' + compN + '건') : '주문 ' + orderN + '건'));
    if (cnt.textContent !== txt) cnt.textContent = txt;
  }
  const wl = (typeof S.wallet === 'number' && S.wallet > 0) ? S.wallet : Wallet.get();
  if (wl !== _posWalletShown) { _posWalletShown = wl; const w = $('pos-wallet'); if (w) w.textContent = '💰 ' + fmtWon(wl); }
  const nb = $('pos-new');
  if (nb) nb.classList.toggle('hidden', !(S.posNewT > 0));
}
function posCook(orderId) {
  // v5.2: 자동 이동 없음 — POS에서 조리할 주문을 '콕' 지정하고, 직접 조리실 가스레인지 앞으로!
  if (S.mode !== 'playing' || S.modal) return;
  const order = S.orders.find(function (o) { return o.id === orderId && o.status === 'queued'; });
  if (!order) { toast('🍜 이미 조리 중이거나 사라진 주문이에요', '', 1000); return; }
  S.cookPick = orderId;
  closePosDrawer();
  try { Sound.tap(); Sound.unlock(); } catch (e) {}
  toast('📍 ' + order.seatId + '번 ' + order.item.icon + ' ' + order.item.name + ' — 조리실 가스레인지 앞에서 🍳 조리 버튼!', 'gold', 1700);
}
function posResolve(cid) {
  if (S.mode !== 'playing' || S.modal) return;
  const comp = S.complaints.find(function (c) { return c.id === cid && c.status === 'queued'; });
  if (!comp) { toast('✅ 이미 해결된 민원이에요!', '', 1000); return; }
  closePosDrawer();
  complaintTap(comp);
}

/* =========================================================
   v5: 직원 고용 상점 (영구 저장) + 매장을 걸어다니는 3D 직원
   ========================================================= */
const shopModalEl = $('shop-modal');
function staffLookFor(def) {
  return { skin: '#E9BE79', hairHex: '#16161e', hairName: '민머리', hairStyle: 'bald', capHex: null, capName: null, glasses: 'none', beard: 'none', mole: 'none', eyes: 'round', brow: 'flat', mouth: 'smile', shirtHex: def.shirt, pantsHex: def.pants };
}
// v5.1: 조리알바 홈 = 조리실 입장 가능 구역 안 · 조리대(화구) 앞!
const STAFF_HOME = { cleaner: { x: -2.6, z: 4.95, yaw: 0.4 }, cook: { x: -4.62, z: 2.98, yaw: -Math.PI * 0.5 }, manager: { x: -1.0, z: 6.2, yaw: Math.PI },
  security: { x: 1.0, z: 5.0, yaw: Math.PI * 0.9 }, tech: { x: 0.1, z: 4.2, yaw: Math.PI }, cashier: { x: -1.2, z: 7.4, yaw: Math.PI } };
const COOK_STAND_X = -4.60;   // 조리실 입장 가능 구역(조리대 ↔ 모니터 카운터 사이) 안 조리 위치 x
function spawnStaffEntity(def) {
  if (!def || def.role === 'upgrade') return null;
  if (S.staff.some(function (s) { return s.defId === def.id; })) return null;
  const look = staffLookFor(def);
  const group = buildChar(look, { staff: true, apronHex: def.apron, badgeText: def.tag, headset: true });
  const home = STAFF_HOME[def.role] || STAFF_HOME.cleaner;
  group.position.set(home.x, 0, home.z);
  group.rotation.y = home.yaw;
  scene.add(group);
  const st = {
    defId: def.id, role: def.role, tag: def.tag, name: def.name, def: def,
    x: home.x, z: home.z, hx: home.x, hz: home.z, yaw: home.yaw, speed: def.role === 'cook' ? 3.3 : 3.2,
    group: group, refs: group.userData.refs, look: look, nameTag: def.tag,
    state: 'idle', path: [], phase: rnd(0, 6), walkT: 0, carry: null, cool: 0.8, job: null, workT: 0, cookT: 0, cookDur: 1, cookOrder: null, nextCook: rnd(6.5, 9.0)
  };
  attachTray(group);
  // 이름표 (카메라 쪽 고정 빌보드: 청소알바 / 조리알바 / 야간매니저)
  let tagMesh = null;
  try {
    const tex = canvasTexture(256, 80, function (g) {
      g.clearRect(0, 0, 256, 80);
      g.fillStyle = 'rgba(8,12,28,0.92)'; roundRectPath(g, 4, 8, 248, 64, 22); g.fill();
      g.lineWidth = 5; g.strokeStyle = def.tagColor || '#35e7ff'; roundRectPath(g, 6, 10, 244, 60, 20); g.stroke();
      g.fillStyle = '#ffffff'; g.font = '900 ' + (def.tag.length > 4 ? 34 : 40) + 'px "Jua", "Noto Sans CJK KR", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(def.tag, 128, 42);
    });
    const mat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
    tagMesh = new T.Mesh(new T.PlaneGeometry(0.66, 0.205), mat);
    tagMesh.rotation.x = -0.92;
    tagMesh.position.set(home.x, 2.06, home.z);
    tagMesh.userData.noShadow = true;
    scene.add(tagMesh);
  } catch (e) { tagMesh = null; }
  st.tagMesh = tagMesh;
  S.staff.push(st);
  return st;
}
function spawnHiredStaff() {
  const h = loadHired();
  SHOP.forEach(function (def) { if (h[def.id] && def.role !== 'upgrade') spawnStaffEntity(def); });
}
function updateShiftScaleLabel() {
  const el = $('shift-scale');
  const c = S.cfg || dayConfig(1);
  const head = c.gameMode === 'endless' ? '⏱ ♾️ 무한 모드 · 한 바퀴 15분(게임 07:00~24:00)' : (c.gameMode === 'kidmode' ? '⏱ 🧒 잼민이 모드 · 한 판 5분(게임 13:00~18:00)' : (c.isFull ? '⏱ ☀️ 종일 알바 · 한 판 15분 = 게임 17시간(07:00~24:00)' : '⏱ 1분 = 1시간 · 한 판 5분'));
  if (el) el.textContent = head + ' · PC 이용료 ₩' + Math.round(c.pcRatePerHour).toLocaleString('en-US') + '/h' + (S.pcBoost ? ' · 📣 +33%' : '');
}

/* ---------- 상점 UI (v5.5: 🧑‍💼 직원 고용 탭 + 🪑 좌석 확장 탭) ---------- */
function shopTabSet(tab) {
  S.shopTab = (tab === 'extend') ? 'extend' : ((tab === 'items') ? 'items' : 'staff');
  const ts = $('shop-tab-staff'), te = $('shop-tab-extend'), ti = $('shop-tab-items');
  if (ts) ts.classList.toggle('on', S.shopTab === 'staff');
  if (te) te.classList.toggle('on', S.shopTab === 'extend');
  if (ti) ti.classList.toggle('on', S.shopTab === 'items');
  renderShop();
}
function renderShop() {
  S.wallet = Wallet.get();
  const wv = $('shop-wallet-val'); if (wv) wv.textContent = fmtWon(S.wallet);
  const ts = $('shop-tab-staff'), te = $('shop-tab-extend'), ti = $('shop-tab-items');
  if (ts) ts.classList.toggle('on', S.shopTab === 'staff');
  if (te) te.classList.toggle('on', S.shopTab === 'extend');
  if (ti) ti.classList.toggle('on', S.shopTab === 'items');
  const list = $('shop-list'); if (!list) return;
  let html = '';
  if (S.shopTab === 'extend') {
    // v5.5: 🪑 좌석(구역) 확장·해금 — A열 기본 오픈, B/C/D열 확장
    SEAT_GROUPS.forEach(function (g) {
      const open = Unlock.isOpenGroup(g.id);
      const isBase = g.price <= 0;
      const lack = Math.max(0, g.price - S.wallet);
      const seatsTxt = g.from === g.to ? (g.from + '번') : (g.from + '~' + g.to + '번');
      const cnt = g.to - g.from + 1;
      html += '<div class="shop-item seat-group' + (open ? ' owned' : '') + '" data-group="' + g.id + '">' +
        '<div class="si-ico">' + (open ? '🪑' : '🔒') + '</div>' +
        '<div class="si-main"><div class="si-name">' + g.ico + ' ' + g.label + ' <small class="sg-range">' + seatsTxt + ' · ' + cnt + '석</small>' + (open ? ' <span class="si-owned">' + (isBase ? '기본 오픈 ✓' : '오픈 완료 ✓') + '</span>' : '') + '</div>' +
        '<div class="si-desc">' + g.desc + '</div>' +
        (open ? '' : (lack > 0 ? '<div class="si-lack">₩' + lack.toLocaleString('en-US') + ' 더 필요</div>' : '<div class="si-ok">지금 바로 확장 가능!</div>')) +
        '</div>' +
        '<button class="si-buy' + (open ? ' owned' : '') + '" type="button" data-extend="' + g.id + '"' + (open ? ' disabled' : '') + '>' + (open ? '오픈됨' : '₩' + g.price.toLocaleString('en-US')) + '</button>' +
        '</div>';
    });
    html += '<div class="shop-ext-note">🪑 현재 오픈 좌석 <b>' + Unlock.count() + ' / 24석</b> · 잠긴 구역은 손님·주문·민원·빌런이 스폰되지 않아요!</div>';
  } else if (S.shopTab === 'items') {
    // v6.0: 🎒 아이템 · 업그레이드 (⚡ 부스터 · 🧪 멘탈 청심환 · 🧴 빌런 퇴치제 · 🖥️ 컴퓨터 업그레이드)
    SHOP_ITEMS.forEach(function (it) {
      if (it.kind === 'upgrade') {
        const lv = PcUpgrade.level();
        const maxed = lv >= PC_UPGRADE_MAX;
        const price = PcUpgrade.nextPrice();
        const lack = Math.max(0, price - S.wallet);
        const nextCut = Math.round((1 - Math.max(0.12, 1 - (lv + 1) * 0.18)) * 100);
        html += '<div class="shop-item' + (maxed ? ' owned' : '') + '" data-item="pcup">' +
          '<div class="si-ico">' + it.icon + '</div>' +
          '<div class="si-main"><div class="si-name">' + it.name + ' <span class="si-owned">Lv.' + lv + ' / ' + PC_UPGRADE_MAX + '</span></div>' +
          '<div class="si-desc">' + it.desc + '</div>' +
          '<div class="si-pay">' + (maxed ? ('최고 레벨 달성! · 렉·장비 민원 ' + Math.round((1 - PcUpgrade.lagFactor()) * 100) + '% 감소') : ('다음 Lv.' + (lv + 1) + ' → ' + fmtWon(price) + ' · 렉·장비 민원 ' + nextCut + '% 감소 · 영구 저장')) + '</div>' +
          (maxed ? '' : (lack > 0 ? '<div class="si-lack">₩' + lack.toLocaleString('en-US') + ' 더 필요</div>' : '<div class="si-ok">지금 바로 업그레이드 가능!</div>')) +
          '</div>' +
          '<button class="si-buy' + (maxed ? ' owned' : '') + '" type="button" data-itembuy="pcup"' + (maxed ? ' disabled' : '') + '>' + (maxed ? 'MAX' : '₩' + price.toLocaleString('en-US')) + '</button>' +
          '</div>';
      } else {
        const owned = Items.get(it.key);
        const maxed = owned >= it.max;
        const lack = Math.max(0, it.price - S.wallet);
        html += '<div class="shop-item' + (owned > 0 ? ' owned' : '') + '" data-item="' + it.id + '">' +
          '<div class="si-ico">' + it.icon + '</div>' +
          '<div class="si-main"><div class="si-name">' + it.name + ' <span class="si-owned">보유 ×' + owned + ' / ' + it.max + '</span></div>' +
          '<div class="si-desc">' + it.desc + '</div>' +
          '<div class="si-pay">소모품 ' + fmtWon(it.price) + ' · 최대 ' + it.max + '개 보유</div>' +
          (maxed ? '<div class="si-lack">보유 한도 가득! (최대 ' + it.max + '개)</div>' : (lack > 0 ? '<div class="si-lack">₩' + lack.toLocaleString('en-US') + ' 더 필요</div>' : '<div class="si-ok">지금 바로 구매 가능!</div>')) +
          '</div>' +
          '<button class="si-buy' + (maxed ? ' owned' : '') + '" type="button" data-itembuy="' + it.id + '"' + (maxed ? ' disabled' : '') + '>' + (maxed ? '가득' : '₩' + it.price.toLocaleString('en-US')) + '</button>' +
          '</div>';
      }
    });
    html += '<div class="shop-ext-note">⚡🧪🧴 소모품은 플레이 중 화면 왼쪽 아이템 바에서 바로 사용! · 🖥️ 컴퓨터 업그레이드는 <b>localStorage 영구 저장</b>!</div>';
  } else {
    SHOP.forEach(function (def) {
      const owned = !!S.hired[def.id];
      const lack = Math.max(0, def.price - S.wallet);
      html += '<div class="shop-item' + (owned ? ' owned' : '') + '" data-id="' + def.id + '">' +
        '<div class="si-ico">' + def.icon + '</div>' +
        '<div class="si-main"><div class="si-name">' + def.name + (owned ? ' <span class="si-owned">' + (def.role === 'upgrade' ? '적용중 ✓' : '고용중 ✓') + '</span>' : '') + '</div>' +
        '<div class="si-desc">' + def.desc + '</div>' +
        '<div class="si-pay">' + (def.role === 'upgrade' ? ('채용 ' + fmtWon(def.price) + ' · 1회 구매 영구 적용') : ('채용 ' + fmtWon(def.price) + ' · 채용 시 평생 근무')) + '</div>' +
        (owned ? '' : (lack > 0 ? '<div class="si-lack" data-lack="' + def.id + '">₩' + lack.toLocaleString('en-US') + ' 더 필요</div>' : '<div class="si-ok">지금 바로 고용 가능!</div>')) +
        '</div>' +
        '<button class="si-buy' + (owned ? ' owned' : '') + '" type="button" data-buy="' + def.id + '"' + (owned ? ' disabled' : '') + '>' + (owned ? (def.role === 'upgrade' ? '적용중' : '출근중') : '₩' + def.price.toLocaleString('en-US')) + '</button>' +
        '</div>';
    });
  }
  list.innerHTML = html;
}
function openShop() {
  if (!(S.mode === 'playing' || S.mode === 'title') || S.modal) return;
  try { toastRoot.innerHTML = ''; } catch (e) {}
  S.hired = loadHired();
  S.modal = 'shop';
  renderShop();
  if (shopModalEl) shopModalEl.classList.remove('hidden');
  try { Sound.ui(); } catch (e) {}
}
/* v5.5: 🪑 좌석 구역 확장 구매 — 지갑 차감 → localStorage 저장 → 즉시 해금(네온 켜짐 연출!) */
function buySeatGroup(gid) {
  gid = String(gid).toUpperCase();
  const g = SEAT_GROUP_BY_ID[gid];
  if (!g) return false;
  if (g.price <= 0 || Unlock.isOpenGroup(gid)) { toast('이미 오픈한 좌석 구역이에요!', '', 1000); return false; }
  const cur = Wallet.get();
  if (cur < g.price) {
    toast('💸 앗! ₩' + (g.price - cur).toLocaleString('en-US') + ' 더 필요해요!', 'bad', 1500);
    try { Sound.buzz(); } catch (e) {}
    renderShop();
    return false;
  }
  Wallet.spend(g.price);
  Unlock.state[gid] = true;
  Unlock.save();
  applyAllSeatLocks();
  S.wallet = Wallet.get(); _posWalletShown = -1;
  try { Sound.hire(); Sound.fanfare(); Sound.coin(); } catch (e) {}
  flash('gold', 0.75);
  // 해금되는 순간 — 새 좌석 모니터에 시안 네온이 차례로 켜지는 연출 + 효과음
  for (let id = g.from; id <= g.to; id++) {
    const seat = W.seats[id - 1];
    if (!seat) continue;
    seat._unlockFlashT = 1.8;
    try { spawnFloat('✨ 오픈!', [seat.x, 1.55, seat.z], '#7dffc4', 1.2); } catch (e) {}
  }
  try { toast('🎉 ' + g.label + ' 완료! ' + g.from + '~' + g.to + '번 ' + (g.to - g.from + 1) + '석이 활짝 열렸어요! (오픈 좌석 ' + Unlock.count() + '/24)', 'gold', 2400); } catch (e) {}
  renderShop(); updatePosUi();
  if (S.mode === 'title') refreshTitleStats();
  return true;
}
function closeShop() {
  if (S.modal === 'shop') S.modal = null;
  if (shopModalEl) shopModalEl.classList.add('hidden');
  try { Sound.ui(); } catch (e) {}
}
function buyStaff(id) {
  const def = SHOP_BY_ID[id];
  if (!def) return false;
  S.hired = loadHired();
  if (S.hired[def.id]) { toast('이미 고용한 직원이에요!', '', 1000); return false; }
  const cur = Wallet.get();
  if (cur < def.price) {
    toast('💸 앗! ₩' + (def.price - cur).toLocaleString('en-US') + ' 더 필요해요!', 'bad', 1500);
    try { Sound.buzz(); } catch (e) {}
    renderShop();
    return false;
  }
  Wallet.spend(def.price);
  S.hired[def.id] = true;
  saveHired(S.hired);
  if (def.role === 'upgrade') {
    S.pcBoost = true;
    S.cfg.pcRatePerHour = Math.round(TIME_SCALE.pcRatePerHour * 4 / 3);   // v6.0.5: ₩1,500 × 4/3 = 정확히 ₩2,000/h
    updateShiftScaleLabel();
  } else {
    if (S.mode === 'playing') { const st = spawnStaffEntity(def); if (st) st.cool = 0.25; }
  }
  S.wallet = Wallet.get();
  _posWalletShown = -1;
  try { Sound.hire(); Sound.fanfare(); } catch (e) {}
  toast('🎉 ' + def.name + ' 고용 완료! ' + (def.role === 'upgrade' ? 'PC 이용료 +33%!' : (def.tag + ' 출근! 채용비는 1회 지불 · 이제 평생 근무해요!')), 'gold', 2200);
  renderShop(); updatePosUi();
  if (S.mode === 'title') refreshTitleStats();
  return true;
}
/* v6.0: 🎒 상점 아이템 구매 (소모품 3종 · 🖥️ 컴퓨터 업그레이드 영구 Lv.1~5) */
function buyShopItem(id) {
  const it = SHOP_ITEM_BY_ID[id];
  if (!it) return false;
  S.wallet = Wallet.get();
  if (it.kind === 'upgrade') {
    const lv = PcUpgrade.level();
    if (lv >= PC_UPGRADE_MAX) { toast('🖥️ 이미 최고 레벨(Lv.5)이에요!', '', 1200); return false; }
    const price = PcUpgrade.nextPrice();
    const cur = Wallet.get();
    if (cur < price) { toast('💸 앗! ₩' + (price - cur).toLocaleString('en-US') + ' 더 필요해요!', 'bad', 1500); try { Sound.buzz(); } catch (e) {} renderShop(); return false; }
    Wallet.spend(price);
    store.set(K.PCUP, lv + 1);
    S.wallet = Wallet.get(); _posWalletShown = -1;
    try { Sound.hire(); Sound.fanfare(); } catch (e) {}
    toast('🖥️ 컴퓨터 업그레이드 Lv.' + (lv + 1) + ' 완료! PC 렉·장비 고장 민원 ' + Math.round((1 - PcUpgrade.lagFactor()) * 100) + '% 감소 (영구 저장)', 'gold', 2300);
    renderShop(); updatePosUi();
    return true;
  }
  const owned = Items.get(it.key);
  if (owned >= it.max) { toast(it.icon + ' ' + it.name + '은(는) 이미 최대 ' + it.max + '개 보유 중이에요!', '', 1300); return false; }
  const cur = Wallet.get();
  if (cur < it.price) { toast('💸 앗! ₩' + (it.price - cur).toLocaleString('en-US') + ' 더 필요해요!', 'bad', 1500); try { Sound.buzz(); } catch (e) {} renderShop(); return false; }
  Wallet.spend(it.price);
  Items.add(it.key, 1);
  S.wallet = Wallet.get(); _posWalletShown = -1;
  try { Sound.hire(); Sound.coin(); } catch (e) {}
  toast(it.icon + ' ' + it.name + ' 구매 완료! 보유 ×' + Items.get(it.key) + ' — 플레이 중 왼쪽 아이템 바에서 사용!', 'gold', 2100);
  renderShop(); updatePosUi(); refreshUseBar();
  return true;
}

/* v6.0: 플레이 중 아이템 사용 (⚡ 부스터 · 🧪 멘탈 청심환 · 🧴 빌런 퇴치제) */
let _useSig = '';
function refreshUseBar() {
  const bar = $('use-bar'); if (!bar) return;
  const b = Items.get(K.BOOSTER), c = Items.get(K.CHUNGSHIM), sp = Items.get(K.SPRAY);
  const show = S.mode === 'playing' && (b + c + sp) > 0;
  bar.classList.toggle('hidden', !show);
  if (!show) { _useSig = ''; return; }
  const boostTxt = S.boostT > 0 ? ('⚡ ' + Math.ceil(S.boostT) + 's') : ('×' + b);
  const sig = boostTxt + '|' + c + '|' + sp + '|' + (S.boostT > 0 ? 1 : 0) + '|' + (S.mental >= S.mentalMax ? 1 : 0);
  if (sig === _useSig) return;
  _useSig = sig;
  const eb = $('use-booster'), ec = $('use-chungshim'), es = $('use-spray');
  if (eb) { eb.classList.toggle('off', b <= 0 && !(S.boostT > 0)); eb.classList.toggle('on', S.boostT > 0); }
  if (ec) ec.classList.toggle('off', c <= 0 || S.mental >= S.mentalMax);
  if (es) es.classList.toggle('off', sp <= 0);
  const lb = $('use-booster-n'); if (lb) lb.textContent = boostTxt;
  const lc = $('use-chungshim-n'); if (lc) lc.textContent = '×' + c;
  const ls = $('use-spray-n'); if (ls) ls.textContent = '×' + sp;
}
function useBooster() {
  if (S.mode !== 'playing' || S.modal) return;
  if (S.boostT > 0) { toast('⚡ 부스터가 이미 켜져 있어요! (' + Math.ceil(S.boostT) + '초 남음)', '', 1100); return; }
  if (!Items.spend(K.BOOSTER, 1)) { toast('⚡ 부스터가 없어요! 🏪 상점·확장 → 🎒 아이템에서 구매!', '', 1300); return; }
  S.boostT = 60; S.boostFxT = 0;
  try { Sound.fanfare(); flash('gold', 0.6); } catch (e) {}
  spawnFloat('⚡ 부스터 ON! 60초 질주!', [alba.x, 1.8, alba.z], '#ffe14d', 1.4);
  toast('⚡ 부스터 발동! 60초간 이동속도 +35% · 조리 속도 UP · 네온 트레일!', 'gold', 1900);
  refreshUseBar();
}
function useChungshim() {
  if (S.mode !== 'playing' || S.modal) return;
  if (S.mental >= S.mentalMax) { toast('❤️ 멘탈이 이미 가득 찼어요!', '', 1100); return; }
  if (!Items.spend(K.CHUNGSHIM, 1)) { toast('🧪 멘탈 청심환이 없어요! 🏪 상점·확장 → 🎒 아이템에서 구매!', '', 1300); return; }
  S.mental = Math.min(S.mentalMax, S.mental + 1);
  try { Sound.resolve(); flash('green', 0.5); } catch (e) {}
  updateHeartsHud(true);
  spawnFloat('🧪 멘탈 +1 ❤️', [alba.x, 1.8, alba.z], '#7dffc4', 1.2);
  toast('🧪 멘탈 청심환! 멘탈 하트 +1 회복 ❤️ (최대 3개 보유)', 'good', 1400);
  refreshUseBar();
}
function useSpray() {
  if (S.mode !== 'playing' || S.modal) return;
  // 활성 빌런 찾기 — 좌석 빌런(진상 포함) > 흡연실 빌런
  let target = null;
  for (let i = 0; i < W.seats.length && !target; i++) {
    const st = W.seats[i], c = st.customer;
    if (!c) continue;
    if (c.villain) {
      if (c.villain.kind === 'running_kid' && c.villain.state !== 'active') continue;
      target = { type: 'villain', seat: st, c: c }; break;
    }
    if (c.angry) { target = { type: 'angry', seat: st, c: c }; break; }
  }
  if (!target && SmokeRoom.active.length) target = { type: 'smoke', sv: SmokeRoom.active[0] };
  if (!target) { toast('🧴 지금 퇴치할 빌런이 없어요! (사용 안 됨)', '', 1200); return; }
  if (!Items.spend(K.SPRAY, 1)) { toast('🧴 빌런 퇴치제가 없어요! 🏪 상점·확장 → 🎒 아이템에서 구매!', '', 1300); return; }
  try { Sound.fanfare(); flash('gold', 0.8); } catch (e) {}
  if (target.type === 'smoke') {
    smokeVillainSuccess(target.sv, true);
  } else if (target.type === 'angry') {
    const seat = target.seat, c = target.c;
    c.angry = null; setCharFace(c, 'normal');
    S.angries = Math.max(0, S.angries - 1);
    S.stats.calmed = (S.stats.calmed || 0) + 1;
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); updateComboHud();
    spawnFloat('🧴 빌런 퇴치제! 진정 완료', [seat.x, 1.95, seat.z], '#7dffc4', 1.25);
    toast('🧴 빌런 퇴치제! ' + seat.id + '번 진상 즉시 진정 완료! (보너스는 정산 때 지급)', 'gold', 1700);
  } else {
    const seat = target.seat;
    spawnFloat('🧴 빌런 퇴치제!', [seat.x, 1.9, seat.z], '#7dffc4', 1.2);
    villainSuccess(seat);
  }
  refreshUseBar();
}

/* ---------- 직원 행동 (걷기 · 청소 · 서빙 · 조리 · 야간 신분증 · 민원 보조) ---------- */
function staffSetPath(st, tx, tz) {
  st.path = findPath(st.x, st.z, tx, tz);
  st.dest = { x: tx, z: tz };
}
function staffWalk(st, dt) {
  if (!st.path || !st.path.length) return true;
  const wp = st.path[0];
  const dx = wp.x - st.x, dz = wp.z - st.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.05) { st.path.shift(); return st.path.length === 0; }
  const stepLen = Math.min(d, st.speed * dt);
  st.x += (dx / d) * stepLen; st.z += (dz / d) * stepLen;
  st.yaw = Math.atan2(dx, dz);
  st.phase += dt * 10;
  return false;
}
function staffAnim(st, dt, moving) {
  const refs = st.refs;
  st.group.position.set(st.x, 0, st.z);
  st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw || 0, dt * 12);
  if (moving) {
    const sw = Math.sin(st.phase);
    refs.legL.rotation.x = sw * 0.68; refs.legR.rotation.x = -sw * 0.68;
    if (st.carry) { refs.armR.rotation.x = -2.35; refs.armL.rotation.x = -sw * 0.5; }
    else { refs.armL.rotation.x = -sw * 0.58; refs.armR.rotation.x = sw * 0.58; }
    st.group.position.y = Math.abs(sw) * 0.04;
  } else {
    refs.legL.rotation.x = lerp(refs.legL.rotation.x, 0, dt * 10);
    refs.legR.rotation.x = lerp(refs.legR.rotation.x, 0, dt * 10);
  }
  if (st.tagMesh) st.tagMesh.position.set(st.x, 2.06, st.z);
}
function staffIdleAnim(st, dt) {
  const refs = st.refs;
  st.walkT += dt * 2.4;
  st.group.position.set(st.x, Math.sin(st.walkT) * 0.012, st.z);
  st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw || Math.PI, dt * 8);
  refs.legL.rotation.x = lerp(refs.legL.rotation.x, 0, dt * 10);
  refs.legR.rotation.x = lerp(refs.legR.rotation.x, 0, dt * 10);
  refs.armL.rotation.x = lerp(refs.armL.rotation.x, -0.05, dt * 8);
  refs.armR.rotation.x = lerp(refs.armR.rotation.x, st.carry ? -2.35 : 0.05, dt * 8);
  if (st.tagMesh) st.tagMesh.position.set(st.x, 2.06, st.z);
}
function updateStaff(dt) {
  if (!S.staff || !S.staff.length) return;
  for (let i = 0; i < S.staff.length; i++) {
    const st = S.staff[i];
    if (!st.group.parent) continue;
    if (st.role === 'cleaner') updateCleanerStaff(dt, st);
    else if (st.role === 'cook') updateCookStaff(dt, st);
    else if (st.role === 'manager') updateManagerStaff(dt, st);
    else if (st.role === 'security') updateSecurityStaff(dt, st);   // v6.0.2 (#15887)
    else if (st.role === 'tech') updateTechStaff(dt, st);
    else if (st.role === 'cashier') updateCashierStaff(dt, st);
  }
}
// 🧹 서빙·청소 알바: ① 더러운 자리 청소 → ② 완성 음식 자동 서빙 → ③ 민원 일부 보조
function cleanerPickJob(st) {
  for (let i = 0; i < W.seats.length; i++) {
    const s = W.seats[i];
    if (s.state === 'dirty' && (!s._claim || s._claim === st.defId)) { return { type: 'clean', seat: s }; }
  }
  // v6.0: 💨 먼지 뭉치 자동 정리 (더러운 자리 다음 우선순위)
  if (S.dust) for (let di = 0; di < S.dust.length; di++) {
    const d = S.dust[di];
    if (!d._claim || d._claim === st.defId) return { type: 'dust', dust: d };
  }
  if (!st.carry && carryCount() === 0) {
    const o = S.orders.find(function (x) { return x.status === 'ready' && x.traySlot >= 0 && (!x._claim || x._claim === st.defId); });
    if (o) { const seat = W.seats[o.seatId - 1]; if (seat && seatHasOutstandingOrder(seat, o) && seat.state === 'waiting' && seat.customer && !seat.customer.villain && !seat.customer.angry) return { type: 'deliver', order: o, seat: seat }; }
  }
  if (!st.carry) {
    const comp = S.complaints.find(function (c) { return c.status === 'queued' && (!c._claim || c._claim === st.defId); });
    if (comp) { const s = W.seats[comp.seatId - 1]; if (s && s.customer) return { type: 'complaint', comp: comp, seat: s }; }
  }
  return null;
}
function updateCleanerStaff(dt, st) {
  const refs = st.refs;
  st.cool -= dt;
  if (st.state === 'idle') {
    if (st.carry && st.carry.status === 'dead') st.carry = null;
    if (st.cool > 0) { staffIdleAnim(st, dt); return; }
    const job = cleanerPickJob(st);
    if (!job) {
      if (dist2(st.x, st.z, st.hx, st.hz) > 0.7) {
        if (!st.path || !st.path.length) staffSetPath(st, st.hx, st.hz);
        const done = staffWalk(st, dt); staffAnim(st, dt, !done);
        if (done) { st.path = []; st.yaw = STAFF_HOME.cleaner.yaw; }
      } else staffIdleAnim(st, dt);
      st.cool = 0.85;   // v6.0.2 (#15899): 알바생이라 살짝 느림!
      return;
    }
    st.job = job;
    if (job.type === 'clean') { job.seat._claim = st.defId; staffSetPath(st, job.seat.sx, job.seat.sz); }
    else if (job.type === 'deliver') {
      if (!st.carry) { job.phase = 'pick'; job.order._claim = st.defId; staffSetPath(st, L.trayStand.x, L.trayStand.z); }
      else { job.phase = 'drop'; staffSetPath(st, job.seat.sx, job.seat.sz); }
    } else if (job.type === 'complaint') { job.comp._claim = st.defId; staffSetPath(st, job.seat.sx, job.seat.sz); }
    else if (job.type === 'dust') { job.dust._claim = st.defId; staffSetPath(st, job.dust.x, job.dust.z); }
    st.state = 'go';
    return;
  }
  if (st.state === 'go') {
    const arrived = staffWalk(st, dt);
    staffAnim(st, dt, !arrived);
    const j = st.job;
    if (!arrived) {
      if (j) {
        if (j.type === 'clean' && j.seat.state !== 'dirty') { st.job = null; st.state = 'idle'; st.cool = 0.15; }
        else if (j.type === 'dust' && S.dust.indexOf(j.dust) < 0) { st.job = null; st.state = 'idle'; st.cool = 0.15; }
        else if (j.type === 'complaint' && (!j.comp || j.comp.status !== 'queued')) { st.job = null; st.state = 'idle'; st.cool = 0.15; }
        else if (j.type === 'deliver' && (j.order.status === 'dead' || !S.orders.includes(j.order) || (j.phase === 'pick' && j.order.status !== 'ready'))) { try { delete j.order._claim; } catch (e) {} st.job = null; st.state = 'idle'; st.cool = 0.2; }
      }
      return;
    }
    st.path = [];
    if (!j) { st.state = 'idle'; return; }
    if (j.type === 'clean') {
      if (j.seat.state !== 'dirty') { try { delete j.seat._claim; } catch (e) {} st.job = null; st.state = 'idle'; st.cool = 0.1; return; }
      st.state = 'work'; st.workT = 0.8; st.yaw = Math.PI; return;
    }
    if (j.type === 'dust') {
      if (S.dust.indexOf(j.dust) < 0) { st.job = null; st.state = 'idle'; st.cool = 0.1; return; }
      st.state = 'work'; st.workT = 0.8; st.yaw = Math.PI; return;
    }
    if (j.type === 'deliver') {
      if (j.phase === 'pick') {
        const o = j.order;
        if (o && o.status === 'ready' && carryCount() === 0) {
          o.status = 'carried'; o._carrier = st.defId;
          if (o.traySlot >= 0) { removeTrayDish(o.traySlot); o.traySlot = -1; }
          delete o._claim;
          st.carry = o; j.phase = 'drop';
          staffSetPath(st, j.seat.sx, j.seat.sz);
          try { Sound.ui(); } catch (e) {}
          spawnFloat('🍽️ ' + st.tag + ' 픽업!', [st.x, 1.6, st.z], '#9fe8ff', 0.8);
          return;
        }
        try { delete j.order._claim; } catch (e) {}
        st.job = null; st.state = 'idle'; st.cool = 0.5; return;
      }
      // drop
      st.state = 'work'; st.workT = 0.5; st.yaw = Math.PI; return;
    }
    if (j.type === 'complaint') {
      if (!j.comp || j.comp.status !== 'queued') { st.job = null; st.state = 'idle'; st.cool = 0.15; return; }
      st.state = 'work'; st.workT = 0.95; st.yaw = Math.PI; return;
    }
    st.state = 'idle';
    return;
  }
  if (st.state === 'work') {
    st.workT -= dt;
    st.group.position.set(st.x, 0, st.z);
    st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw, dt * 10);
    const j = st.job;
    if (j && (j.type === 'clean' || j.type === 'dust')) {
      // 빗자루/걸레질 모션 (v6.0: 먼지 뭉치도 쓱쓱)
      const sw = Math.sin(S.tNow * 15);
      refs.armR.rotation.x = -1.15 + sw * 0.3; refs.armL.rotation.x = -0.7 - sw * 0.2;
      refs.legL.rotation.x = 0.12; refs.legR.rotation.x = -0.12;
    } else if (j && j.type === 'complaint') {
      refs.armR.rotation.x = -1.3 + Math.sin(S.tNow * 9) * 0.25; refs.armL.rotation.x = -0.5;
    } else if (j && j.type === 'deliver') {
      refs.armR.rotation.x = -2.2; refs.armL.rotation.x = -0.3;
    }
    if (st.workT > 0) return;
    st.job = null; st.state = 'idle'; st.cool = 0.55;   // v6.0.2 (#15899): 쿨다운 +40~60% 여유
    if (!j) return;
    if (j.type === 'clean') {
      try { delete j.seat._claim; } catch (e) {}
      if (j.seat.state === 'dirty') {
        doClean(j.seat);
        S.stats.staffCleaned = (S.stats.staffCleaned || 0) + 1;
        spawnFloat('🧹 ' + st.tag + ' 청소 완료!', [j.seat.x, 1.6, j.seat.z - 0.3], '#7dffc4', 1.0);
      }
    } else if (j.type === 'dust') {
      try { delete j.dust._claim; } catch (e) {}
      if (S.dust.indexOf(j.dust) >= 0) dustClean(j.dust, st.tag);
    } else if (j.type === 'complaint') {
      resolveComplaint(j.comp.id, st);
    } else if (j.type === 'deliver') {
      const o = st.carry || j.order;
      st.carry = null;
      if (o && o.status === 'carried' && j.seat && seatHasOutstandingOrder(j.seat, o) && j.seat.state === 'waiting') {
        doDeliver(j.seat, o, st);
        S.stats.staffServed = (S.stats.staffServed || 0) + 1;
      }
    }
  }
}
// 🧑‍🍳 주방 조리 알바: 카운터 주문표를 일정 간격으로 자동 조리 → 트레이에 완성
const BOT_COOK_TIME = 5.0;   // v6.0.5: 🧑‍🍳 봇 직원(주방 조리 알바)이 음식 1개를 조리하는 소요 시간 — 정확히 5초!
function updateCookStaff(dt, st) {
  const refs = st.refs;
  st.nextCook -= dt;
  if (st.state === 'idle') {
    // v5.1: 입장 가능 구역 안 조리대 앞 홈 자리(선택한 화구 앞)로 걸어가 대기
    if (dist2(st.x, st.z, st.hx, st.hz) > 0.12) {
      if (!st.path || !st.path.length) staffSetPath(st, st.hx, st.hz);
      const done = staffWalk(st, dt);
      staffAnim(st, dt, !done);
      if (done) { st.path = []; st.yaw = -Math.PI * 0.5; }
      return;
    }
    staffIdleAnim(st, dt);
    if (st.nextCook > 0) return;
    const q = queuedOrders();
    const b = freeBurner();
    const slot = freeTraySlot();
    const busy = S.orders.filter(function (o) { return o.status === 'cooking' || o.status === 'ready'; }).length;
    if (q.length && b >= 0 && slot >= 0 && busy < 3) {
      const o = q[0];
      const burner = W.burners[b];
      o.status = 'cooking'; o.burner = b; o.progress = 0; o._cookStaff = st.defId;
      burner.cooking = o;
      burner.ringMat.color.setHex(o.item.cat === 'drink' ? 0x2a7fb8 : 0xff8a1a);
      if (o.item.cat !== 'drink') burner.glowMat.opacity = 0.5;
      try { Sound.ui(); } catch (e) {}
      toast('🧑‍🍳 조리알바가 [' + o.seatId + '번석] ' + o.item.name + ' 조리 시작!', '', 1300);
      spawnFloat('🧑‍🍳 ' + o.item.icon + ' 조리 시작!', [burner.x, 1.55, burner.z], o.item.accent || '#ffb347', 0.9);
      st.state = 'cook'; st.cookOrder = o; st.cookT = BOT_COOK_TIME; st.cookDur = BOT_COOK_TIME;   // v6.0.5: 봇 직원 음식 조리 시간 = 정확히 5초! (진행 바 5초에 0→100%)
      // v5.1: 고른 화구 앞(입장 가능 구역 안)으로 서서 조리 — 조리대 쪽(서쪽)을 바라봄
      st.hx = COOK_STAND_X; st.hz = burner.z - 0.04;
      st.yaw = -Math.PI * 0.5;
    } else {
      st.nextCook = 1.0;
    }
    return;
  }
  if (st.state === 'cook') {
    const o = st.cookOrder;
    if (!o || o.status !== 'cooking' || !o._cookStaff) { st.state = 'idle'; st.cookOrder = null; st.nextCook = 1.0; return; }
    const b = (o.burner >= 0) ? W.burners[o.burner] : null;
    if (!b || b.cooking !== o) { st.state = 'idle'; st.cookOrder = null; st.nextCook = 1.0; return; }
    st.cookT -= dt;
    o.progress = clamp(1 - st.cookT / st.cookDur, 0, 1);
    // 고른 화구 앞 자리로 살짝 이동(같은 통로 안이라 직선 이동 OK)
    { const dxs = st.hx - st.x, dzs = st.hz - st.z, dds = Math.hypot(dxs, dzs);
      if (dds > 0.03) { const sl = Math.min(dds, 3.2 * dt); st.x += dxs / dds * sl; st.z += dzs / dds * sl; } }
    st.group.position.set(st.x, 0, st.z);
    st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw, dt * 10);
    if (st.tagMesh) st.tagMesh.position.set(st.x, 2.06, st.z);
    const sw = Math.sin(S.tNow * 9);
    refs.armR.rotation.x = -1.3 + sw * 0.2; refs.armL.rotation.x = -1.05 - sw * 0.14;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
    if (st.cookT <= 0) {
      const grade = { key: 'ok', label: o.item.name + ' 완성!', sub: '조리알바가 뚝딱!', bonus: 0, tipMul: 0.95, perfect: false };
      o._cookStaff = null;
      finishCook(b, o, grade);
      S.stats.staffCooks = (S.stats.staffCooks || 0) + 1;
      spawnFloat('🧑‍🍳 조리알바 완성!', [st.x, 2.0, st.z], '#7dffc4', 1.05);
      st.state = 'idle'; st.cookOrder = null; st.nextCook = rnd(6.5, 9.0);   // v6.0.5: 조리 완료 후 다음 주문 시작까지 6.5~9초 대기 (조리 자체는 5초)
    }
  }
}
// 🪪 야간 매니저: 22:00 이후 좌석 신분증 검사 자동 처리(정확도 높음) + 민원 보조
function freeSeatCheckFor(st) {
  for (let i = 0; i < W.seats.length; i++) {
    const s = W.seats[i], c = s.customer;
    if (c && c.check && !c.check.done && s.state !== 'entering' && s.state !== 'dirty' && s.state !== 'eating' && (!c._mgrClaim || c._mgrClaim === st.defId)) return s;
  }
  return null;
}
function updateManagerStaff(dt, st) {
  const refs = st.refs;
  if (st.state === 'idle') {
    st.cool -= dt;
    if (st.cool > 0) { staffIdleAnim(st, dt); return; }
    if (S.night) {
      const seat = freeSeatCheckFor(st);
      if (seat) {
        seat.customer._mgrClaim = st.defId;
        st.job = { type: 'check', seat: seat, c: seat.customer };
        staffSetPath(st, seat.sx, seat.sz);
        st.state = 'go';
        return;
      }
    }
    const comp = S.complaints.find(function (c) { return c.status === 'queued' && (!c._claim || c._claim === st.defId); });
    if (comp) {
      const s = W.seats[comp.seatId - 1];
      if (s && s.customer) { comp._claim = st.defId; st.job = { type: 'complaint', comp: comp, seat: s }; staffSetPath(st, s.sx, s.sz); st.state = 'go'; return; }
    }
    if (dist2(st.x, st.z, st.hx, st.hz) > 0.7) {
      if (!st.path || !st.path.length) staffSetPath(st, st.hx, st.hz);
      const done = staffWalk(st, dt); staffAnim(st, dt, !done);
      if (done) { st.path = []; st.yaw = STAFF_HOME.manager.yaw; }
    } else staffIdleAnim(st, dt);
    st.cool = 0.95;   // v6.0.2 (#15899): 매니저도 살짝 느릿하게!
    return;
  }
  if (st.state === 'go') {
    const arrived = staffWalk(st, dt);
    staffAnim(st, dt, !arrived);
    const j = st.job;
    if (!arrived) {
      if (j) {
        if (j.type === 'check' && (!j.c || !j.c.check || j.c.check.done || j.seat.customer !== j.c)) { if (j.c) j.c._mgrClaim = null; st.job = null; st.state = 'idle'; st.cool = 0.2; }
        else if (j.type === 'complaint' && (!j.comp || j.comp.status !== 'queued')) { st.job = null; st.state = 'idle'; st.cool = 0.2; }
      }
      return;
    }
    st.path = [];
    if (!j) { st.state = 'idle'; return; }
    st.state = 'work'; st.workT = j.type === 'check' ? 1.1 : 0.75; st.yaw = Math.PI;
    return;
  }
  if (st.state === 'work') {
    st.workT -= dt;
    st.group.position.set(st.x, 0, st.z);
    st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw, dt * 10);
    refs.armR.rotation.x = -1.2 + Math.sin(S.tNow * 8) * 0.14; refs.armL.rotation.x = -0.75 + Math.sin(S.tNow * 6 + 1) * 0.08;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
    if (st.workT > 0) return;
    const j = st.job; st.job = null; st.state = 'idle'; st.cool = rnd(14, 18);   // v6.0.2 (#15899): 신분증 보조 주기 약 14~18초
    if (!j) return;
    if (j.type === 'check') {
      const c = j.c;
      if (c) c._mgrClaim = null;
      if (j.seat.customer === c && c && c.check && !c.check.done) {
        spawnFloat('🪪 야간매니저 검사!', [j.seat.x, 1.95, j.seat.z], '#c9b3ff', 1.1);
        const pass = !!(c.data && c.data.correctPass);
        S.stats.mgrChecks = (S.stats.mgrChecks || 0) + 1;
        decideSeatID(c, pass, true, false);
      }
    } else if (j.type === 'complaint') {
      resolveComplaint(j.comp.id, st);
      st.cool = rnd(8, 12);
    }
  }
}

/* ---------------------------------------------------------
   v6.0.2 (#15887 · #15899): 신규 직원 3명 — 보안·질서 알바 · PC 수리기사 · 카운터 캐셔
   모두 "자동 보조 (알바생이라 살짝 느림!)" — 주기적으로 느긋하게 도와준다!
   --------------------------------------------------------- */
// 🛡️ 보안·질서 알바: 활성 진상 빌런(좌석)·흡연실 빌런을 주기적으로 자동 진압! (약 16~22초 간격)
function securityPickJob(st) {
  for (let i = 0; i < W.seats.length; i++) {
    const s = W.seats[i], c = s.customer;
    if (!c || !Unlock.isOpen(s.id)) continue;
    if (c.villain && !(c.villain.kind === 'running_kid' && c.villain.state === 'returning') && (!c._secClaim || c._secClaim === st.defId)) return { type: 'villain', seat: s, c: c };
    if (c.angry && (!c._secClaim || c._secClaim === st.defId)) return { type: 'angry', seat: s, c: c };
  }
  if (SmokeRoom.active.length) {
    const sv = SmokeRoom.active.find(function (x) { return !x._secClaim || x._secClaim === st.defId; });
    if (sv) return { type: 'smoke', sv: sv };
  }
  return null;
}
function updateSecurityStaff(dt, st) {
  const refs = st.refs;
  if (st.state === 'idle') {
    st.cool -= dt;
    if (st.cool > 0) { staffIdleAnim(st, dt); return; }
    const job = securityPickJob(st);
    if (!job) {
      if (dist2(st.x, st.z, st.hx, st.hz) > 0.7) {
        if (!st.path || !st.path.length) staffSetPath(st, st.hx, st.hz);
        const done = staffWalk(st, dt); staffAnim(st, dt, !done);
        if (done) { st.path = []; st.yaw = STAFF_HOME.security.yaw; }
      } else staffIdleAnim(st, dt);
      st.cool = 0.85;
      return;
    }
    st.job = job;
    if (job.type === 'villain' || job.type === 'angry') { job.c._secClaim = st.defId; staffSetPath(st, job.seat.sx, job.seat.sz); }
    else if (job.type === 'smoke') { job.sv._secClaim = st.defId; staffSetPath(st, L.smoke.doorX - 0.35, L.smoke.cz); }
    st.state = 'go';
    return;
  }
  if (st.state === 'go') {
    const arrived = staffWalk(st, dt);
    staffAnim(st, dt, !arrived);
    const j = st.job;
    if (!arrived) {
      if (j) {
        if (j.type === 'villain' && (!j.c || !j.c.villain || j.seat.customer !== j.c)) { if (j.c) j.c._secClaim = null; st.job = null; st.state = 'idle'; st.cool = 0.3; }
        else if (j.type === 'angry' && (!j.c || !j.c.angry || j.seat.customer !== j.c)) { if (j.c) j.c._secClaim = null; st.job = null; st.state = 'idle'; st.cool = 0.3; }
        else if (j.type === 'smoke' && SmokeRoom.active.indexOf(j.sv) < 0) { st.job = null; st.state = 'idle'; st.cool = 0.3; }
      }
      return;
    }
    st.path = [];
    if (!j) { st.state = 'idle'; return; }
    st.state = 'work'; st.workT = j.type === 'smoke' ? 1.2 : 1.1; st.yaw = Math.PI;
    return;
  }
  if (st.state === 'work') {
    st.workT -= dt;
    st.group.position.set(st.x, 0, st.z);
    st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw, dt * 10);
    refs.armR.rotation.x = -1.3 + Math.sin(S.tNow * 10) * 0.25; refs.armL.rotation.x = -0.8 + Math.sin(S.tNow * 8 + 1) * 0.12;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
    if (st.workT > 0) return;
    const j = st.job; st.job = null; st.state = 'idle'; st.cool = rnd(16, 22);   // v6.0.2 (#15899): 빌런 진압 간격 약 16~22초
    if (!j) return;
    if (j.type === 'villain') {
      const c = j.c; if (c) c._secClaim = null;
      if (j.seat.customer === c && c && c.villain) {
        S.stats.secCalmed = (S.stats.secCalmed || 0) + 1;
        spawnFloat('🛡️ 보안알바 진압!', [j.seat.x, 1.95, j.seat.z], '#8fc7ff', 1.1);
        toast('🛡️ 보안알바가 [' + j.seat.id + '번] 빌런을 자동 진압!', 'good', 1300);
        villainSuccess(j.seat);
      }
    } else if (j.type === 'angry') {
      const c = j.c; if (c) c._secClaim = null;
      if (j.seat.customer === c && c && c.angry) {
        c.angry = null; setCharFace(c, 'normal'); S.angries = Math.max(0, S.angries - 1);
        alba.calmSeatId = null;
        S.stats.calmed++; S.stats.secCalmed = (S.stats.secCalmed || 0) + 1;
        try { Sound.calmDone(); } catch (e) {}
        flash('gold', 0.6);
        spawnFloat('🛡️ 보안알바 진정 완료!', [j.seat.x, 1.95, j.seat.z], '#8fc7ff', 1.1);
        toast('🛡️ 보안알바가 ' + j.seat.id + '번 진상 손님을 진정시켰어요!', 'gold', 1400);
      }
    } else if (j.type === 'smoke') {
      const sv = j.sv; delete sv._secClaim;
      if (SmokeRoom.active.indexOf(sv) >= 0) {
        S.stats.secCalmed = (S.stats.secCalmed || 0) + 1;
        spawnFloat('🛡️ 보안알바 흡연실 진압!', [sv.x, 1.6, sv.z], '#8fc7ff', 1.1);
        if (sv.kind === 'smoke_minor') smokeMinorCaught(sv); else smokeVillainSuccess(sv, false);
      }
    }
  }
}
// 🛠️ PC 수리기사: PC 렉(lag)·장비 고장(gear) 민원을 주기적으로 자동 수리! (약 18~24초 간격)
function techPickJob(st) {
  const comp = S.complaints.find(function (c) { return c.status === 'queued' && (c.type === 'lag' || c.type === 'gear') && (!c._claim || c._claim === st.defId); });
  if (comp) { const s = W.seats[comp.seatId - 1]; if (s && s.customer && !s.customer.angry && !s.customer.villain) return { type: 'complaint', comp: comp, seat: s }; }
  return null;
}
function updateTechStaff(dt, st) {
  const refs = st.refs;
  if (st.state === 'idle') {
    st.cool -= dt;
    if (st.cool > 0) { staffIdleAnim(st, dt); return; }
    const job = techPickJob(st);
    if (!job) {
      if (dist2(st.x, st.z, st.hx, st.hz) > 0.7) {
        if (!st.path || !st.path.length) staffSetPath(st, st.hx, st.hz);
        const done = staffWalk(st, dt); staffAnim(st, dt, !done);
        if (done) { st.path = []; st.yaw = STAFF_HOME.tech.yaw; }
      } else staffIdleAnim(st, dt);
      st.cool = 0.85;
      return;
    }
    st.job = job; job.comp._claim = st.defId; staffSetPath(st, job.seat.sx, job.seat.sz);
    st.state = 'go';
    return;
  }
  if (st.state === 'go') {
    const arrived = staffWalk(st, dt);
    staffAnim(st, dt, !arrived);
    const j = st.job;
    if (!arrived) {
      if (j && j.type === 'complaint' && (!j.comp || j.comp.status !== 'queued')) { st.job = null; st.state = 'idle'; st.cool = 0.3; }
      return;
    }
    st.path = [];
    if (!j) { st.state = 'idle'; return; }
    st.state = 'work'; st.workT = 1.0; st.yaw = Math.PI;
    return;
  }
  if (st.state === 'work') {
    st.workT -= dt;
    st.group.position.set(st.x, 0, st.z);
    st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw, dt * 10);
    refs.armR.rotation.x = -1.25 + Math.sin(S.tNow * 11) * 0.28; refs.armL.rotation.x = -0.7 + Math.sin(S.tNow * 9) * 0.12;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
    if (st.workT > 0) return;
    const j = st.job; st.job = null; st.state = 'idle'; st.cool = rnd(18, 24);   // v6.0.2 (#15899): PC 수리 간격 약 18~24초
    if (!j) return;
    if (j.type === 'complaint') {
      S.stats.techFixed = (S.stats.techFixed || 0) + 1;
      spawnFloat('🛠️ 수리기사 출동!', [j.seat.x, 1.95, j.seat.z], '#ffd166', 1.1);
      resolveComplaint(j.comp.id, st);
    }
  }
}
// 💳 카운터 캐셔: 과자·음료 주문 빠른 자동 서빙 + 카운터 계열(etc) 민원 보조! (약 16~20초 간격)
function cashierPickJob(st) {
  const o = S.orders.find(function (x) { return x.status === 'queued' && x.item && (x.item.cat === 'snack' || x.item.cat === 'drink') && (!x._claim || x._claim === st.defId); });
  if (o) { const seat = W.seats[o.seatId - 1]; if (seat && seatHasOutstandingOrder(seat, o) && seat.state === 'waiting' && seat.customer && !seat.customer.villain && !seat.customer.angry) return { type: 'serve', order: o, seat: seat }; }
  const comp = S.complaints.find(function (c) { return c.status === 'queued' && c.type === 'etc' && (!c._claim || c._claim === st.defId); });
  if (comp) { const s = W.seats[comp.seatId - 1]; if (s && s.customer && !s.customer.angry && !s.customer.villain) return { type: 'complaint', comp: comp, seat: s }; }
  return null;
}
function updateCashierStaff(dt, st) {
  const refs = st.refs;
  if (st.state === 'idle') {
    st.cool -= dt;
    if (st.cool > 0) { staffIdleAnim(st, dt); return; }
    const job = cashierPickJob(st);
    if (!job) {
      if (dist2(st.x, st.z, st.hx, st.hz) > 0.7) {
        if (!st.path || !st.path.length) staffSetPath(st, st.hx, st.hz);
        const done = staffWalk(st, dt); staffAnim(st, dt, !done);
        if (done) { st.path = []; st.yaw = STAFF_HOME.cashier.yaw; }
      } else staffIdleAnim(st, dt);
      st.cool = 0.85;
      return;
    }
    st.job = job;
    if (job.type === 'serve') {
      job.order._claim = st.defId;
      job.order.status = 'cooking'; job.order.burner = -1; job.order._cashier = st.defId; job.order.progress = 0.25;
      staffSetPath(st, job.seat.sx, job.seat.sz);
      toast('💳 카운터 캐셔가 [' + job.order.seatId + '번석] ' + job.order.item.icon + ' ' + job.order.item.name + ' 빠른 서빙 준비!', '', 1300);
    } else if (job.type === 'complaint') {
      job.comp._claim = st.defId; staffSetPath(st, job.seat.sx, job.seat.sz);
    }
    st.state = 'go';
    return;
  }
  if (st.state === 'go') {
    const arrived = staffWalk(st, dt);
    staffAnim(st, dt, !arrived);
    const j = st.job;
    if (!arrived) {
      if (j) {
        if (j.type === 'serve' && (!j.order || j.order.status !== 'cooking' || !S.orders.includes(j.order) || j.seat.order !== j.order || !j.seat.customer)) { try { delete j.order._claim; delete j.order._cashier; } catch (e) {} st.job = null; st.state = 'idle'; st.cool = 0.4; }
        else if (j.type === 'complaint' && (!j.comp || j.comp.status !== 'queued')) { st.job = null; st.state = 'idle'; st.cool = 0.4; }
      }
      return;
    }
    st.path = [];
    if (!j) { st.state = 'idle'; return; }
    st.state = 'work'; st.workT = j.type === 'serve' ? 0.6 : 0.9; st.yaw = Math.PI;
    return;
  }
  if (st.state === 'work') {
    st.workT -= dt;
    st.group.position.set(st.x, 0, st.z);
    st.group.rotation.y = angleLerp(st.group.rotation.y, st.yaw, dt * 10);
    refs.armR.rotation.x = -1.9 + Math.sin(S.tNow * 10) * 0.2; refs.armL.rotation.x = -0.5 + Math.sin(S.tNow * 9) * 0.15;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
    if (st.workT > 0) return;
    const j = st.job; st.job = null; st.state = 'idle'; st.cool = rnd(16, 20);   // v6.0.2 (#15899): 캐셔 간격 약 16~20초
    if (!j) return;
    if (j.type === 'serve') {
      const o = j.order, seat = j.seat;
      try { delete o._claim; delete o._cashier; } catch (e) {}
      if (o && o.status === 'cooking' && seat && seatHasOutstandingOrder(seat, o) && seat.state === 'waiting' && seat.customer) {
        o.tipMul = (o.tipMul === undefined || o.tipMul > 0.95) ? 0.95 : o.tipMul;
        S.stats.cashierServed = (S.stats.cashierServed || 0) + 1;
        doDeliver(seat, o, st);
      } else if (o && S.orders.includes(o)) { o.status = 'queued'; o.progress = 0; }
    } else if (j.type === 'complaint') {
      S.stats.cashierServed = (S.stats.cashierServed || 0) + 1;
      resolveComplaint(j.comp.id, st);
    }
  }
}

/* ---------------------------------------------------------
   주문 / 조리 / 서빙
   --------------------------------------------------------- */
function seatOrderPos(seat) { return [seat.x, 1.98, seat.z - 0.05]; }

function startOrder(seat) {
  const c = seat && seat.customer;
  if (!c) return null;
  // v6.0.4: 손님당 음식 주문 상한 — 일반 1개 · 빌런 2개 (미완료 주문 개수 기준 + 방문당 총량)
  if (!canAddOrderForSeat(seat)) { c.willOrder = false; return null; }
  const item = pickMenuForOrder();   // v5.6: 타임존별 주문 가중치 (아침 라면·커피 / 잼민이 음료·소떡소떡 …)
  // v5: 손님이 주문하면 좌석이 아니라 '카운터 POS 주문 모니터' 대기열로 딱딱 접수!
  const order = {
    id: ++S.orderSeq, seatId: seat.id, custId: c.id, item,
    status: 'queued', patience: S.cfg.orderPatience, patienceMax: S.cfg.orderPatience,
    burner: -1, traySlot: -1, progress: 0, t0: S.time
  };
  if (!seat.order) seat.order = order;   // 대표 주문 = 가장 오래된 미완료 주문 (빌런 손님은 2개까지 동시 가능)
  seat.state = 'waiting';
  c.willOrder = false;
  c.ordersTotal = (c.ordersTotal || 0) + 1;
  if (c.ordersTotal > 1) S.stats.extraOrders = (S.stats.extraOrders || 0) + 1;
  seat.eatItem = null;
  S.orders.push(order);
  // 띵동! 카운터 POS 알림 + 토스트 + POS 모니터 플로팅
  try { Sound.posDing(); } catch (e) {}
  toast('띵동! [' + seat.id + '번석] ' + item.name + ' 주문 들어왔습니다!', 'gold', 1700);
  spawnFloat('🔔 ' + seat.id + '번 ' + item.icon + ' 주문!', [L.monX, 1.92, L.monOrderZ], item.accent || '#ffe14d', 1.1);
  S.posNewT = 1.8;
  alba.surpriseT = 0.45;   // 알바 놀람 모션
  updatePosUi();
  return order;
}
function cancelOrder(order) {
  const i = S.orders.indexOf(order);
  if (i >= 0) S.orders.splice(i, 1);
  try { if (Cook.active && Cook.order === order) abortCook(); } catch (e) {}
  try { if (Snack.active && Snack.order === order) closeSnackModal(false); } catch (e) {}
  if (order.burner >= 0) {
    const b = W.burners[order.burner];
    if (b.cooking === order) { b.cooking = null; b.ringMat.color.setHex(0x4a2410); b.glowMat.opacity = 0; b.steam.material.opacity = 0; b.pot.rotation.z = 0; }
    order.burner = -1;
  }
  if (order.traySlot >= 0) { removeTrayDish(order.traySlot); order.traySlot = -1; }
  try { removeCarriedOrder(order); } catch (e) {}
  if (!carryCount()) setBubble('carry', null);
  order.status = 'dead';
  const seat = S.seats[order.seatId - 1];
  if (seat) {
    const rest = seatOldestOutstandingOrder(seat);   // v6.0.4: 다른 미완료 주문이 남아 있으면 대표를 넘긴다
    if (seat.order === order || !seat.order) seat.order = rest;
    if (seat.state !== 'dirty' && !seat.order && seat.state === 'waiting' && seat.customer) seat.state = 'seated';
  }
}
function orderLost(seat, why) {
  const order = seat.order;
  const c = seat.customer;
  if (!order || !c) return;
  // v6.0.2 (#15865): 음식이 늦어 시간 초과 → 멘탈 하트 −1 없음! 손님이 화나서 나가지 않고 "음식값 환불" 후 조용히 주문 취소!
  if (why === 'timeout') {
    const item = order.item || {};
    const price = Math.max(0, Math.round(item.price || 0));
    cancelOrder(order);
    seat.order = seatOldestOutstandingOrder(seat);   // v6.0.4: 빌런 손님의 다음 미완료 주문이 남아 있으면 유지
    seat.state = seat.order ? 'waiting' : 'seated';
    c.willOrder = false;
    S.stats.refunds = (S.stats.refunds || 0) + price;
    S.stats.refundCount = (S.stats.refundCount || 0) + 1;
    S.combo = 0; updateComboHud();
    try { Sound.buzz(); } catch (e) {}
    toast('💸 음식이 늦어서 메뉴값 ' + fmtWon(price) + ' 환불!', 'bad', 1800);
    spawnFloat('💸 환불 -' + fmtWon(price), seatOrderPos(seat), '#ffd166', 1.0);
    addUnhappy('refund');   // v6.0.2 (#15931): 환불 1회는 금액 차감만 · 누적 3회마다 추가 멘탈 압박!
    updatePosUi();
    return;
  }
  S.stats.orderLost++;
  S.combo = 0;
  Sound.fail();
  toast('😡 ' + seat.id + '번 손님이 화나서 나갔어요!', 'bad', 1500);
  spawnFloat('😡', seatOrderPos(seat), '#ff7b88', 1.0);
  startLeaving(seat, why);
  updateComboHud();
}

function queuedOrders() {
  return S.orders.filter((o) => o.status === 'queued').sort((a, b) => a.id - b.id);
}
function freeBurner() {
  for (let i = 0; i < W.burners.length; i++) if (!W.burners[i].cooking) return i;
  return -1;
}
function freeTraySlot() {
  for (let i = 0; i < L.traySlots.length; i++) {
    if (!W.trayDish[i] && !S.orders.some((o) => o.status === 'ready' && o.traySlot === i)) return i;
  }
  return -1;
}

function stationTap() {
  // v5.2: 조리대 앞(조리실 입장 가능 구역의 화구 쪽)에 가까이 있을 때만 조리 시작!
  if (S.mode !== 'playing' || S.modal) return;
  if (!nearStove()) { toast('🍳 조리실 가스레인지 앞으로 걸어가서 조리하세요!', '', 1100); return; }
  const q = queuedOrders();
  const busyCount = S.orders.filter((o) => o.status === 'cooking' || o.status === 'ready').length;
  if (q.length === 0) {
    if (S.orders.some((o) => o.status === 'cooking')) { toast('🔥 조리 중...', '', 900); return; }
    if (S.orders.some((o) => o.status === 'ready')) { toast('🍽️ 완성된 음식은 트레이에서 픽업해서 서빙!', 'gold', 1500); return; }
    if (queuedComplaints().length) { toast('🚨 민원은 해당 좌석으로 가서 🛠️ 수리!', 'bad', 1300); return; }
    toast('📝 대기 중인 주문이 없어요', '', 1000);
    return;
  }
  if (freeBurner() < 0) { toast('🔥 화구가 꽉 찼어요!', 'bad', 1000); return; }
  if (busyCount >= 3) { toast('🍽️ 접시가 가득! 먼저 배달하세요!', 'bad', 1300); return; }
  const order = q.find(function (o) { return o.id === S.cookPick; }) || q[0];
  doStartCook(order);
}
function doStartCook(order) {
  if (S.mode !== 'playing' || S.modal) return;
  if (!order || order.status !== 'queued') { toast('🍜 조리할 주문이 없어요!', '', 900); return; }
  if (freeBurner() < 0) { toast('🔥 화구가 꽉 찼어요!', 'bad', 1000); return; }
  if (S.orders.filter(function (o) { return o.status === 'cooking' || o.status === 'ready'; }).length >= 3) { toast('🍽️ 접시가 가득! 먼저 배달하세요!', 'bad', 1300); return; }
  S.cookPick = 0;
  try { Sound.tap(); Sound.unlock(); } catch (e) {}
  if (order.item && order.item.cat === 'snack') {
    // v6.0: 🍿 과자 패러디는 화구 없이 즉시 '빠른 서빙' 미니게임!
    if (S.orders.filter(function (o) { return o.status === 'cooking' || o.status === 'ready'; }).length >= 4) { toast('🍽️ 접시가 가득! 먼저 배달하세요!', 'bad', 1300); return; }
    order.status = 'cooking'; order.burner = -1; order.progress = 0.35;
    openSnackModal(order);
    return;
  }
  runAlbaAction({ act: 'startCook', data: { orderId: order.id } });
}
function orderTapReady(seat) {
  // v5.2: 완성된 음식은 조리실 트레이에서 직접 픽업(🍽️) → 해당 좌석으로 걸어가 서빙(🍽️)! (자동 이동 없음)
  const order = S.orders.find((o) => o.seatId === seat.id && o.status === 'ready');
  if (!order) return false;
  toast('🍽️ 조리실 완성 트레이에서 🍽️ 픽업한 뒤 ' + seat.id + '번석에 서빙하세요!', 'gold', 1500);
  return true;
}
function seatTap(seat) {
  // v5.2: 좌석 탭·버블 탭·상황 버튼 공용 — 가까이 있을 때만 바로 상호작용 (자동 걷기 없음!)
  if (S.mode !== 'playing' || S.modal || !seat) return;
  const c = seat.customer;
  // v5.5: 잠긴 좌석(확장 전) — 안내만
  if (seat.locked && !c) { toast('🔒 ' + seat.id + '번 자리는 준비 중! 🏪 상점·확장에서 오픈하세요!', '', 1400); return; }
  // v5.5: 잼민이 뛰어 다니기 빌런 — 좌석이 아니라 '지금 뛰고 있는 잼민이'에게 가까이 가야 제지!
  if (c && c.villain && c.villain.kind === 'running_kid') {
    if (c.villain.state === 'returning') { toast('😅 잼민이가 자리로 돌아가는 중!', '', 900); return; }
    if (c.villain.state !== 'active') return;
    if (albaDist(c.x, c.z) > INTERACT_R + 0.3) { toast(c.villain.sneak ? '🥷 몰래 들어온 잼민이에게 가까이 가서 🛑 퇴실!' : '🏃 뛰어다니는 잼민이에게 가까이 가서 🛑 제지!', '', 1100); return; }
    try { Sound.unlock(); Sound.tap(); } catch (e) {}
    openVillainModal(seat);
    return;
  }
  const nearVk = (c && c.villain && (c.villain.kind === 'kid_hide' || c.villain.kind === 'kid_bother' || c.villain.kind === 'kid_block')) ? c.villain.kind : null;
  const nearX = nearVk ? c.x : seat.sx, nearZ = nearVk ? c.z : seat.sz;
  if (albaDist(nearX, nearZ) > INTERACT_R + (nearVk ? 0.2 : 0)) {
    toast(nearVk === 'kid_hide' ? '🕵️ 숨은 꼬마에게 가까이 가서 찾아보세요!' : (nearVk === 'kid_bother' ? '🐛 달라붙은 꼬마에게 가까이!' : '🚶 ' + seat.id + '번석까지 가까이 걸어가세요!'), '', 900);
    return;
  }
  const cnd = seatCandidate(seat);
  if (cnd) {
    if (cnd.kind === 'calm') alba.calmSeatId = seat.id;
    try { Sound.unlock(); } catch (e) {}
    cnd.fn();
    return;
  }
  // 가까이 있지만 지금 당장 할 일이 없을 때 — 상태 안내만
  if (c && c.angry) { alba.calmSeatId = seat.id; calmTap(seat); return; }
  if (seat.state === 'ordering' && seat.order && seat.customer) {
    seat.order.status = 'queued'; seat.state = 'waiting';
    try { Sound.ui(); } catch (e) {}
    toast('📝 ' + seat.id + '번 주문 접수!', 'gold', 1100);
    return;
  }
  if (seat.state === 'waiting') {
    const order = seat.order;
    if (!order) return;
    if (order.status === 'ready') { orderTapReady(seat); return; }
    if (order.status === 'cooking') { toast('🔥 ' + order.seatId + '번 조리 중... 잠시만!', '', 1000); return; }
    if (order.status === 'carried') {
      // v6.0 (#15553): 쟁반(최대 4개) 안에서 이 좌석 주문과 일치하는 아이템을 자동으로 찾아 서빙!
      const co = findCarriedForSeat(seat) || (alba.carryTray.indexOf(order) >= 0 ? order : null);
      if (co) { doDeliver(seat, co); return; }
      toast('🍽️ 쟁반에 ' + order.seatId + '번 음식이 아직 없어요! 트레이에서 픽업!', '', 1200); return;
    }
    toast('🍜 아직 조리 전! 조리실 가스레인지 앞에서 🍳 조리!', 'gold', 1300);
    return;
  }
  if (seat.state === 'eating') { toast('😋 맛있게 먹는 중!', '', 900); return; }
  if (seat.state === 'seated') { toast(c && c.willOrder ? '🎮 게임에 집중 중... 곧 주문할 거예요' : '🎮 게임에 집중 중... ' + seatRemainMin(c || { stayT: 0 }) + '분 더 이용!', '', 1000); return; }
  if (seat.state === 'entering') { toast('🚶 손님이 자리로 가는 중!', '', 900); return; }
  if (seat.state === 'empty') { toast('🪑 ' + seat.id + '번 빈자리', '', 800); return; }
}
function trayTap(orderId) {
  if (S.mode !== 'playing' || S.modal) return;
  const order = S.orders.find((o) => o.id === orderId && o.status === 'ready');
  if (!order) return;
  if (!nearTray()) { toast('🍽️ 조리실 완성 트레이 앞으로 가까이!', '', 1000); return; }
  if (carryCount() >= CARRY_MAX) { toast('🍽️ 쟁반이 가득 찼어요! (' + carryCount() + '/' + CARRY_MAX + ') — 배달하고 다시 담으세요!', 'bad', 1200); return; }
  Sound.tap();
  doPickup(order);
}

/* ---------------------------------------------------------
   22:00 야간 신분증 검사 (좌석)
   --------------------------------------------------------- */
function assignSeatCheck(seat) {
  const c = seat.customer;
  if (!c || c.check) return;
  c.check = { t: S.cfg.checkTime, dur: S.cfg.checkTime, done: false };
}
function failSeatCheck(seat) {
  const c = seat.customer;
  if (!c || !c.check) return;
  c.check = null;
  S.stats.checkMissed = (S.stats.checkMissed || 0) + 1;
  c.stayT = Math.min(c.stayT, 14);
  try { Sound.fail(); } catch (e) {}
  toast('⏰ ' + seat.id + '번 신분증 검사 방치! 멘탈 -1', 'bad', 1500);
  spawnFloat('⏰ 방치!', [seat.x, 1.75, seat.z], '#ff7b88', 1.0);
  loseMental(1);
}

/* ---------------------------------------------------------
   진상(샷건) + v5.5 신규 진상 빌런 5종 — 진상 타이머마다 순환 등장!
   - angry        : 기존 샷건 진상 (콕콕 3번 진정)
   - outside_food : 아줌마 외부 음식 빌런 — 파마머리/꽃무늬 조끼, 책상 위 반찬통·보온병·김밥
   - dirty_kb     : 키보드 난장판 빌런 — 라면 국물·부스러기·빠진 키캡
   - game_tilt    : 게임 데타 빌런 — 책상 쾅쾅, 초록 진정 존 타이밍 2회
   - adult_tab    : 유해 사이트 빌런 — PG 안전 두꺼운 회색/핑크 픽셀 모자이크 + 🚨 경고
   - running_kid  : 잼민이 뛰어 다니기 빌런 — 작은 체형 R6가 COLLIDERS 지키며 통로 질주!
   각 빌런은 전용 말풍선(대사) + 직접 대응 미니게임 모달(#villain-modal)을 가진다.
   --------------------------------------------------------- */
const VILLAIN_DEFS = {
  angry: { family: 'base', icon: '💢', name: '샷건 진상', short: '탭해서 진정!', quote: '아 진짜!! 게임 왜 이래!!', successShort: '진정 완료' },
  outside_food: { family: 'aju', icon: '🍱', name: '아줌마 외부 음식 빌런', short: '외부음식!', quote: '외부음식 안돼요? 집에서 싸온 건데~', successShort: '정중히 안내 완료', stamp: '정중히 안내 완료!', rsub: '“죄송하지만 외부 음식은 반입 금지예요~” · 보너스 +₩2,000' },
  dirty_kb: { family: 'base', icon: '⌨️', name: '키보드 난장판 빌런', short: '키보드 난장판!', quote: '어? 키보드에 국물 좀 흘렸네~', successShort: '말끔 정리 완료', stamp: '말끔 정리 완료!', rsub: '“다음엔 조심해서 드세요~” · 보너스 +₩2,000' },
  game_tilt: { family: 'base', icon: '🎮', name: '게임 데타 빌런', short: '게임 데타!', quote: '아 데타! 우리 팀 뭐하냐고!!', successShort: '진정 완료', stamp: '멘탈 케어 완료!', rsub: '“진정하시고 서비스 드릴게요!” · 보너스 +₩2,000' },
  adult_tab: { family: 'base', icon: '🚨', name: '유해 사이트 빌런', short: '유해 사이트!', quote: '어... 아무것도 안 봤습니다!', successShort: '차단 완료 · 경고 1회', stamp: '차단 완료!', rsub: '경고 1회! · 보너스 +₩2,000' },
  running_kid: { family: 'kid', icon: '🏃', name: '잼민이 술래잡기 질주', short: '잼민이 질주!', quote: '우와아아! 뛰는 게 재밌어!', successShort: '제지 성공', stamp: '제지 성공!', rsub: '“PC방에선 걸어 다녀요!” · 보너스 +₩2,000' },
  // ---- v6.0: 🧒 잼민이 패밀리 (18:00~21:59 자유입장 · 종일 13~16시 잼민이 타임) ----
  kid_spill: { family: 'kid', icon: '🥤', name: '잼민이 음료수 쏟기', short: '음료 쏟음!', quote: '앗! 콜라가 넘어졌다!', successShort: '닦아냄 완료', stamp: '말끔 닦기 완료!', rsub: '“괜찮아~ 형이 닦아줄게!” · 보너스 +₩2,000' },
  kid_hide: { family: 'kid', icon: '🕵️', name: '잼민이 은신술', short: '어디 숨었지?', quote: '히히~ 날 찾아봐!', successShort: '찾아냄!', stamp: '숨은 꼬마 발견!', rsub: '“여기 있었네~!” · 보너스 +₩2,000' },
  kid_bother: { family: 'kid', icon: '🐛', name: '잼민이 알바 방해', short: '달라붙음!', quote: '형아 나 심심해~ 놀아줘~', successShort: '떼어냄!', stamp: '떼어내기 성공!', rsub: '“잠깐만~ 알바 중이야!” · 보너스 +₩2,000' },
  kid_math: { family: 'kid', icon: '🔢', name: '잼민이 수학문제내기', short: '수학 퀴즈!', quote: '형아 이거 맞혀봐!', successShort: '정답!', stamp: '정답! 통과!', rsub: '“우와 형아 머리 좋다!” · 보너스 +₩2,000' },
  kid_block: { family: 'kid', icon: '🚧', name: '잼민이 가로막기', short: '길막!', quote: '여기 내 자리임! 지나가지 마!', successShort: '비켜줘~', stamp: '정중히 비켜주세요!', rsub: '“통행로는 모두의 거예요~” · 보너스 +₩2,000' },
  // ---- v6.0: 👩 아줌마 패밀리 ----
  aju_smelly: { family: 'aju', icon: '🐟', name: '아줌마 냄새나는 한식', short: '냄새 ㅠㅠ', quote: '냄새가 어때? 맛있지~', successShort: '환기 완료', stamp: '냄새 정리 완료!', rsub: '“환기하니 공기가 맑아졌어요!” · 보너스 +₩2,000' },
  aju_burp: { family: 'aju', icon: '🤢', name: '아줌마 트름하기', short: '트름!', quote: '꺼어억~ 쏘리~', successShort: '탈취 완료', stamp: '창문 열고 탈취 완료!', rsub: '“탈취제 칙칙!” · 보너스 +₩2,000' },
  aju_hint: { family: 'aju', icon: '🗣️', name: '아줌마 다른 사람 훈수두기', short: '훈수!', quote: '그것도 못해? 내가 해줄까~', successShort: '제지 완료', stamp: '정중히 제지 완료!', rsub: '“다른 손님께는 조용히~” · 보너스 +₩2,000' },
  aju_snore: { family: 'aju', icon: '😴', name: '아줌마 코골면서 자기', short: '쿨쿨...', quote: '쿨~ 쿨~ (드르렁)', successShort: '깨움 완료', stamp: '톡톡 깨우기 완료!', rsub: '“여기선 자면 안 돼요~” · 보너스 +₩2,000' },
  // ---- v6.0: 😎 비행청소년 패밀리 (21:00~ · 성인 민폐 타임 위주) ----
  teen_curse: { family: 'teen', icon: '🤬', name: '비행청소년 욕하기', short: '욕설!', quote: '아 씨!! 게임 왜 이러냐!!', successShort: '정숙 안내', stamp: '경고·정숙 안내 완료!', rsub: '“PC방 내 욕설 금지예요!” · 보너스 +₩2,000' },
  teen_loud: { family: 'teen', icon: '📢', name: '비행청소년 떠들기', short: '떠듦!', quote: '아 ㅋㅋㅋㅋ 그거 왜 죽어!!', successShort: '볼륨 다운', stamp: '볼륨 줄이기 완료!', rsub: '“헤드셋 볼륨 좀 줄여주세요~” · 보너스 +₩2,000' },
  teen_bother: { family: 'teen', icon: '😈', name: '비행청소년 다른 사람 방해', short: '옆자리 방해!', quote: '야 너 그렇게 못해? ㅋㅋ', successShort: '자리 분리', stamp: '자리 분리 완료!', rsub: '“서로 떨어진 자리로 안내했어요!” · 보너스 +₩2,000' },
  teen_extort: { family: 'teen', icon: '💰', name: '비행청소년 삥뜯기', short: '삥뜯기!', quote: '짐 좀 맡아둬! 만 원만~', successShort: '중재 완료', stamp: '즉시 중재·퇴실 경고!', rsub: '“금품 요구는 즉시 퇴실 경고예요!” · 보너스 +₩2,000' },
  teen_fight: { family: 'teen', icon: '🥊', name: '비행청소년 싸우기', short: '싸움!', quote: '어? 맞짱 뜨자는 거야?!', successShort: '말림 성공', stamp: '싸움 말리기 성공!', rsub: '“싸우면 둘 다 퇴실이에요!” · 보너스 +₩2,000' },
  // ---- v6.0.2 (#15910): 📹 BJ 방송 빌런 패밀리 4종 (16:00~ · 야간/종일 평범·민폐 타임) ----
  bj_dance: { family: 'bj', icon: '📹', name: 'BJ 갑자기 춤추기', short: '갑자기 막춤!', quote: '별풍선 감사합니당!!', successShort: '춤 제지 완료', stamp: '방송 제지 완료!', rsub: '“PC방은 방송 무대가 아니에요~” · 보너스 +₩2,000' },
  bj_throw: { family: 'bj', icon: '🥫', name: 'BJ 음료수 먹고 던짐', short: '캔 던짐!', quote: '아~ 리액션 간다!', successShort: '캔·음료 정리 완료', stamp: '던진 캔·흘린 음료 정리 완료!', rsub: '“던진 캔은 쓰레기통에~” · 보너스 +₩2,000' },
  bj_weird: { family: 'bj', icon: '📺', name: 'BJ 이상한 방송 송출', short: '이상한 방송!', quote: '이거 조회수 터지겠는데?', successShort: '방송 송출 종료!', stamp: '방송 송출 종료 완료!', rsub: '“그런 방송은 안 돼요!” · 보너스 +₩2,000' },
  bj_noise: { family: 'bj', icon: '🔊', name: 'BJ 소리 공해', short: '소리 공해!', quote: '구독 좋아요 알림설정!!', successShort: '볼륨 다운 완료', stamp: '소리 공해 정리 완료!', rsub: '“헤드셋 볼륨 좀 줄여주세요~” · 보너스 +₩2,000' },
  // ---- v6.0.2 (#15910): 💑 커플 빌런 1종 ----
  couple_annoy: { family: 'couple', icon: '💑', name: '커플 빌런 (그냥 기분이 나쁨)', short: '커플 빌런!', quote: '아… 그냥 기분이 나쁘네', successShort: '눈치 챙김 완료!', stamp: '눈치 챙김 완료! (+기분 회복)', rsub: '“두 분~ 조용히 해주세요!” · 보너스 +₩2,000' },
  // ---- v6.0: 🚬 흡연실 전용 빌런 (드물게 발생) ----
  smoke_butt: { family: 'smoke', icon: '🚬', name: '흡연실 꽁초 투기', short: '꽁초 투기!', quote: '꽁초를 바닥에 팽~', successShort: '꽁초 수거 완료', stamp: '꽁초 수거 완료!', rsub: '“꽁초는 재떨이에 버려주세요~” · 보너스 +₩2,000' },
  smoke_door: { family: 'smoke', icon: '🪟', name: '흡연실 문 열어놓고 흡연', short: '문 활짝!', quote: '연기 빼야지~ 문 좀 열어둘게', successShort: '문 닫음 + 환풍기 ON', stamp: '문 닫고 환풍기 가동!', rsub: '“흡연실 문은 꼭 닫아주세요!” · 보너스 +₩2,000' },
  smoke_minor: { family: 'smoke', icon: '🪪', name: '흡연실 미성년자 몰래 흡연', short: '미성년 흡연?!', quote: '어... 저 성인이에요!', successShort: '신분증 적발!', stamp: '신분증 확인 · 퇴실 안내!', rsub: '“청소년 흡연은 안 돼요!” · 단속 보너스 +₩3,000' }
};
// v5.5.1: 🥷 몰래 들어온 잼민이 — 22:00 이후 잼민이가 뽑혔을 때만 약 28% 확률로 등장하는 희귀 이스터에그
const SNEAK_KID_RATE = 0.28;
const SNEAK_KID_BONUS = 3000;
const SNEAK_KID_QUOTES = ['쉿... 몰래 들어왔지롱! 안 들켰겠지?', '아 10시 넘은 줄 몰랐는데! 한 판만요!'];
const SNEAK_KID_DEF = { icon: '🥷', name: '몰래 들어온 잼민이', short: '몰래 잼민이!', quote: SNEAK_KID_QUOTES[0], successShort: '현장 적발! 퇴실 완료', stamp: '현장 적발! 퇴실 완료!', rsub: '“밤 10시 이후 청소년 출입 금지!” · 단속 보너스 +₩3,000' };
function villainDefOf(v) {
  if (v && v.kind === 'running_kid' && v.sneak) return SNEAK_KID_DEF;
  return (v && VILLAIN_DEFS[v.kind]) || VILLAIN_DEFS.angry;
}
// v6.0: 빌런 3패밀리 15종 + 기존 6종 — VILLAIN_ORDER = 일반(좌석) 스폰 대상 20종 (흡연실 전용 3종은 SMOKE_VILLAINS)
const VILLAIN_ORDER = ['angry', 'outside_food', 'dirty_kb', 'game_tilt', 'adult_tab', 'running_kid',
  'kid_spill', 'kid_hide', 'kid_bother', 'kid_math', 'kid_block',
  'aju_smelly', 'aju_burp', 'aju_hint', 'aju_snore',
  'teen_curse', 'teen_loud', 'teen_bother', 'teen_extort', 'teen_fight',
  'bj_dance', 'bj_throw', 'bj_weird', 'bj_noise', 'couple_annoy'];
const VILLAIN_FAMILY = {};
VILLAIN_ORDER.forEach(function (k) { VILLAIN_FAMILY[k] = (VILLAIN_DEFS[k] && VILLAIN_DEFS[k].family) || 'base'; });
const SMOKE_VILLAINS = ['smoke_butt', 'smoke_door', 'smoke_minor'];
const ADULT_VILLAINS = ['angry', 'outside_food', 'dirty_kb', 'game_tilt', 'adult_tab', 'aju_smelly', 'aju_burp', 'aju_hint', 'aju_snore', 'teen_curse', 'teen_loud', 'teen_bother', 'teen_extort', 'teen_fight', 'bj_dance', 'bj_throw', 'bj_weird', 'bj_noise', 'couple_annoy'];
// v6.0: 시간대 가용성 — 잼민이 패밀리는 13:00~21:59, 비행청소년 패밀리는 21:00~24:00 (야간 22:00 이후는 기존 🥷 몰래 잼민이 희귀 유지)
function villainAvailable(kind, gmin) {
  const fam = VILLAIN_FAMILY[kind] || 'base';
  // v6.0.1: 🧒 잼민이 모드 — 빌런 100% 잼민이 패밀리 6종만 등장!
  if (typeof S !== 'undefined' && S && S.cfg && S.cfg.isKid) return fam === 'kid';
  // v6.0.2 (#15910): 📹 BJ 방송·💑 커플 빌런 — 16:00 이후(종일 평범/성인 민폐 타임 · 야간)에 자연스럽게 등장!
  if (fam === 'bj' || fam === 'couple') return gmin >= 16 * 60;
  // v6.0: running_kid(술래잡기 질주)는 22:00 이후엔 pickVillainKind에서 '🥷 몰래 잼민이 28% / 다른 성인 빌런 재추첨'으로 처리 → 13:00~24:00 백에 포함
  if (kind === 'running_kid') return gmin >= 13 * 60;
  if (fam === 'kid') return gmin >= 13 * 60 && gmin < 22 * 60;
  if (fam === 'teen') return gmin >= 21 * 60;
  return true;
}
function nextVillainKind() {
  // v6.0: 가중치 셔플 백 — 현재 시각에 등장 가능한 빌런만으로 백을 채워 골고루 순환
  const gmin = gameMinutesAt(S.time);
  const w = villainWeightMap();
  if (!S.villainBag || !S.villainBag.length) {
    const avail = VILLAIN_ORDER.filter(function (k) { return villainAvailable(k, gmin); });
    const items = avail.map(function (k) {
      const wk = Math.max(0.01, w[k] === undefined ? 1 : w[k]);
      return { k: k, key: Math.pow(Math.random() || 1e-9, 1 / wk) };
    });
    items.sort(function (a, b) { return a.key - b.key; });
    S.villainBag = items.map(function (it) { return it.k; });
  }
  while (S.villainBag.length) {
    const k = S.villainBag.pop();
    if (villainAvailable(k, gmin)) return k;
  }
  return 'angry';
}
// v5.5.1/v6.0: 시간대 분기 — 자유입장 땐 잼민이 패밀리 가능 · 22:00 이후 잼민이가 뽑히면 28%만 '몰래 들어온 잼민이', 나머지는 다른 성인 빌런으로 재추첨!
function pickVillainKind() {
  const gmin = gameMinutesAt(S.time);
  let kind;
  if (S.cfg && S.cfg.isFull) {
    // 종일/무한: 타임존 가중 랜덤 — 잼민이 타임은 잼민이 패밀리, 성인 민폐 타임은 성인·비행청소년 패밀리 ↑
    const w = villainWeightMap();
    const avail = VILLAIN_ORDER.filter(function (k) { return villainAvailable(k, gmin); });
    let total = 0;
    const ws = avail.map(function (k) { const x = Math.max(0.01, w[k] === undefined ? 1 : w[k]); total += x; return x; });
    let r = Math.random() * total;
    kind = avail[avail.length - 1] || 'angry';
    for (let i = 0; i < avail.length; i++) { r -= ws[i]; if (r <= 0) { kind = avail[i]; break; } }
  } else {
    kind = nextVillainKind();   // 🌙 야간 모드: 가용 종 셔플 백(순환)
  }
  if (kind === 'running_kid' && gmin >= (S.cfg.nightMin || TIME_SCALE.nightMin)) {
    if (Math.random() < SNEAK_KID_RATE) return { kind: 'running_kid', sneak: true };
    const alt = VILLAIN_ORDER.filter(function (k) { return k !== 'running_kid' && VILLAIN_FAMILY[k] !== 'kid' && villainAvailable(k, gmin); });
    return { kind: pick(alt.length ? alt : ADULT_VILLAINS), sneak: false };
  }
  return { kind: kind, sneak: false };
}
// 아줌마 외부 음식 빌런 — 파마머리(회색 웨이브) + 꽃무늬 조끼(핑크) R6 룩
const AJUMMA_LOOK = { skin: '#F2C98A', hairStyle: 'wave', hairHex: '#8d8f9c', hairName: '회색', capHex: null, capName: null, glasses: 'none', beard: 'none', mole: 'cheekL', eyes: 'droopy', brow: 'raised', mouth: 'smirk', shirtHex: '#e0559a', pantsHex: '#5a3a22' };
const AJUMMA_FLOWERS = ['#ffe14d', '#7dffc4', '#ffffff', '#ffb347'];
const KID_SCALE = 0.62;

// 잼민이 질주 웨이포인트 — 행 뒤 가로 통로 + 세로 통로 + 로비 (COLLIDERS에서 circleFree로 검증된 곳만!)
const KID_WAYPOINTS = (function () {
  const pts = [];
  try {
    for (let r = 0; r < L.rowZ.length; r++) {
      const z = L.rowZ[r] + L.serveOff;
      [-3.44, -0.19, 3.25, -5.35, 5.35, -1.2, 1.2].forEach(function (x) { if (circleFree(x, z, 0.28)) pts.push({ x: x, z: z }); });
    }
    [[-4.6, 9.7], [-1.0, 8.4], [-2.4, 6.6], [-0.9, 2.4], [0.2, 1.6], [1.0, -9.2], [3.2, 9.9]].forEach(function (p) { if (circleFree(p[0], p[1], 0.28)) pts.push({ x: p[0], z: p[1] }); });
  } catch (e) {}
  return pts;
})();

function newVillainCandidates() {
  const out = [];
  for (let i = 0; i < W.seats.length; i++) {
    const st = W.seats[i], c = st.customer;
    if (!c || !Unlock.isOpen(st.id)) continue;        // v5.5: 잠긴 구역엔 절대 스폰 0!
    if (c.angry || c.villain) continue;
    if (!canAddVillainActForSeat(st)) continue;   // v6.0.4: 빌런짓은 손님당 1개(방문당) — 이미 빌런짓을 했으면 제외
    if (c.check && !c.check.done) continue;
    if (!(st.state === 'seated' || st.state === 'ordering' || st.state === 'waiting')) continue;
    out.push(st);
  }
  return out;
}
/* v6.0.4 (#16010): 🚶 정문으로 처음부터 그 가족 모습으로 걸어 들어와 빌런짓을 벌이는 '빌런 침입자'
   - 잼민이 빌런은 잼민이 손님에게만! 앉아 있는 성인 손님을 잼민이로 변신시키지 않는다.
   - 가족이 맞는 착석 손님이 없으면 새 잼민이(꼬마 R6 · scale 0.62)·아줌마·비행청소년·BJ·커플이
     입구 문으로 걸어 들어와 자리에 앉은 뒤 바로 빌런짓! (🥷 몰래 잼민이도 입장 때부터 비니+꼬마) */
function pendingVillainWalkIns() {
  let n = 0;
  for (let i = 0; i < W.seats.length; i++) { const c = W.seats[i].customer; if (c && c._pendingVillain) n++; }
  return n;
}
function makeWalkInGuestData(fam, sneak) {
  const base = makeGuestData(S.cfg, { family: fam === 'kid' ? 'kid' : (fam === 'base' ? 'base' : fam) });
  base.family = fam;
  base.archetype = fam === 'base' ? 'adult' : fam;
  base.type = (fam === 'kid' || fam === 'teen') ? 'minor' : 'adult';
  base.correctPass = true;
  base.sneak = false;
  if (fam === 'kid') {
    base.kid = true;
    base.look = makeKidLookV6();
    base.lookOpts = null;
    if (sneak) {   // 🥷 몰래 들어온 잼민이 — 입장 때부터 검정 비니 + 어두운 후드 + 꼬마 체형!
      base.sneak = true;
      base.look.capHex = null; base.look.capName = null;
      base.look.beanieHex = '#15161f'; base.look.shirtHex = '#232838'; base.look.pantsHex = '#1a1d2b';
    }
  } else if (fam === 'aju') {
    base.kid = false; base.lookOpts = { apronHex: 0xd94a8a, badgeText: null, flowers: AJUMMA_FLOWERS };
  } else { base.kid = false; base.lookOpts = null; }
  base.photoLook = cloneLook(base.look);
  return base;
}
function spawnVillainWalkIn(sel) {
  if (S.mode !== 'playing') return null;
  const kind = (sel && sel.kind && VILLAIN_DEFS[sel.kind]) ? sel.kind : 'angry';
  const fam = VILLAIN_FAMILY[kind] || 'base';
  const sneak = !!(sel && sel.sneak);
  const emptySeat = S.seats.find(function (s) { return s.state === 'empty' && !s.customer && Unlock.isOpen(s.id); });
  if (!emptySeat) return null;
  const data = makeWalkInGuestData(fam, sneak);
  const group = buildChar(data.look, data.lookOpts || {});
  if (data.kid) { try { group.scale.setScalar(KID_SCALE); } catch (e) {} }
  scene.add(group);
  group.position.set(L.doorSpawn.x, 0, L.doorSpawn.z);
  group.rotation.y = -Math.PI * 0.5;
  const pv = { kind: kind, sneak: sneak };
  const guest = {
    id: ++S.guestSeq, slot: -1, data: data, group: group, refs: group.userData.refs,
    x: L.doorSpawn.x, z: L.doorSpawn.z, yaw: Math.PI, phase: rnd(0, 6), path: [],
    state: 'passed', patience: 90, maxPatience: 90, free: true, _walkIn: true, _pendingVillain: pv
  };
  try { Sound.doorBell(); } catch (e) {}
  S.guests.push(guest);
  trySeatPassedGuests();
  let seatedSeat = null;
  for (let i = 0; i < W.seats.length; i++) { const c = W.seats[i].customer; if (c && c._pendingVillain === pv) { seatedSeat = W.seats[i]; break; } }
  if (!seatedSeat) {
    const gi = S.guests.indexOf(guest);
    if (gi >= 0) S.guests.splice(gi, 1);
    try { scene.remove(group); } catch (e) {}
    return null;
  }
  return { kind: kind, seatId: seatedSeat.id, walkIn: true, sneak: sneak };
}
function pickVillainKindForFamilies(fams) {
  const gmin = gameMinutesAt(S.time);
  const nightMin = S.cfg.nightMin || TIME_SCALE.nightMin;
  const set = {};
  (fams || []).forEach(function (f) { if (f) set[f] = true; });
  const w = villainWeightMap();
  const avail = VILLAIN_ORDER.filter(function (k) {
    if (!set[VILLAIN_FAMILY[k] || 'base']) return false;
    if (!villainAvailable(k, gmin)) return false;
    if (k === 'running_kid' && gmin >= nightMin) return false;
    return true;
  });
  if (!avail.length) return null;
  let total = 0;
  const ws = avail.map(function (k) { const x = Math.max(0.01, w[k] === undefined ? 1 : w[k]); total += x; return x; });
  let r = Math.random() * total, kind = avail[avail.length - 1];
  for (let i = 0; i < avail.length; i++) { r -= ws[i]; if (r <= 0) { kind = avail[i]; break; } }
  return { kind: kind, sneak: false };
}
function trySpawnAngry(forceKind) {
  if (S.mode !== 'playing') return null;
  if (S.angries + pendingVillainWalkIns() >= S.cfg.maxAngry) return null;
  const candidates = newVillainCandidates();
  if (forceKind === 'sneak_kid') return spawnVillainWalkIn({ kind: 'running_kid', sneak: true });
  if (forceKind) {
    const kind = VILLAIN_DEFS[forceKind] ? forceKind : 'angry';
    const fam = VILLAIN_FAMILY[kind] || 'base';
    const match = candidates.filter(function (st) { return customerFamilyOf(st.customer) === fam; });
    if (match.length) return spawnVillainAt(kind, pick(match), { kind: kind, sneak: false });
    return spawnVillainWalkIn({ kind: kind, sneak: false });
  }
  const sel = pickVillainKind();   // v5.5.1: 시간대 분기(21:59까지 일반 잼민이 / 22:00 이후 희귀 몰래 잼민이)
  const fam = VILLAIN_FAMILY[sel.kind] || 'base';
  const match = candidates.filter(function (st) { return customerFamilyOf(st.customer) === fam; });
  if (match.length) return spawnVillainAt(sel.kind, pick(match), sel);
  // 가족이 맞는 착석 손님이 없다 → 처음부터 그 가족 모습으로 정문으로 걸어 들어온다 (단, 22시 이후 비행청소년 워크인은 제외)
  const gmin = gameMinutesAt(S.time);
  const nightMin = S.cfg.nightMin || TIME_SCALE.nightMin;
  if (fam !== 'teen' || gmin < nightMin) {
    const w = spawnVillainWalkIn(sel);
    if (w) return w;
  }
  // 빈자리가 없으면 → 지금 앉아 있는 손님 가족에 맞는 빌런으로 재추첨
  const alt = pickVillainKindForFamilies(candidates.map(function (st) { return customerFamilyOf(st.customer); }));
  if (alt) {
    const m2 = candidates.filter(function (st) { return customerFamilyOf(st.customer) === (VILLAIN_FAMILY[alt.kind] || 'base'); });
    if (m2.length) return spawnVillainAt(alt.kind, pick(m2), alt);
  }
  return null;
}

/* ---- 빌런 전용 3D 소품: 좌석별 1회 생성 후 kind별 표시/숨김 ---- */
let _mosaicTex = null;
function mosaicWarningTexture() {
  if (_mosaicTex) return _mosaicTex;
  _mosaicTex = canvasTexture(256, 160, function (g, W2, H2) {
    g.fillStyle = '#140c1c'; g.fillRect(0, 0, W2, H2);
    // 두꺼운 회색/핑크 픽셀 모자이크 — 추상 블록만! (사람·형상·선정적 요소 0, PG 안전 코믹 연출)
    const cols = ['#8d919e', '#b7bac6', '#5c6070', '#ff8fd0', '#ffc1e6', '#d9539f', '#6f7380', '#e6e8f0'];
    const cell = 16;
    for (let y = 0; y < 6; y++) for (let x = 0; x < 16; x++) {
      const h = (x * 7 + y * 13 + (x ^ y)) & 7;
      g.fillStyle = cols[(h + ((x + y) % 2) * 3) % cols.length];
      g.fillRect(x * cell + 1, 24 + y * cell + 1, cell - 2, cell - 2);
    }
    // 상단 경고 배지 (노란 삼각형 + 텍스트)
    g.fillStyle = '#d8192e'; g.fillRect(0, 0, W2, 23);
    g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(15, 3); g.lineTo(26, 20); g.lineTo(4, 20); g.closePath(); g.fill();
    g.fillStyle = '#7a0a14'; g.font = '900 15px "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 15, 15);
    g.fillStyle = '#ffffff'; g.font = '900 16px "Jua", "Noto Sans CJK KR", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('유해 사이트 감지!', 142, 12);
    g.strokeStyle = '#ffe14d'; g.lineWidth = 4; g.strokeRect(2, 24, 252, 98);
    g.fillStyle = '#2a0a18'; g.fillRect(0, 122, W2, 38);
    g.fillStyle = '#ffb3d1'; g.font = '900 20px "Jua", "Noto Sans CJK KR", sans-serif';
    g.fillText('X  강제 종료 필요', 128, 142);
  });
  return _mosaicTex;
}
function buildVillainProps(seat, kind) {
  const grp = new T.Group();
  const x = seat.x, dz = seat.z + L.deskOff, topY = 0.748;
  if (kind === 'outside_food') {
    // 책상 위 몰래 꺼낸 반찬통 · 보온병 · 김밥
    addBox(grp, 0.21, 0.1, 0.15, 0x6b3a1a, x - 0.48, topY + 0.05, dz + 0.17);
    addBox(grp, 0.23, 0.035, 0.17, 0xe0432a, x - 0.48, topY + 0.118, dz + 0.17);
    addBox(grp, 0.09, 0.02, 0.09, 0xffe14d, x - 0.48, topY + 0.145, dz + 0.17, { basic: true });
    addCyl(grp, 0.055, 0.06, 0.22, 0xcfd6e2, x + 0.03, topY + 0.11, dz + 0.11, { seg: 12 });
    addCyl(grp, 0.05, 0.055, 0.055, 0xd94a8a, x + 0.03, topY + 0.248, dz + 0.11, { seg: 12 });
    addCyl(grp, 0.05, 0.05, 0.2, 0x1f3a20, x + 0.5, topY + 0.055, dz + 0.17, { seg: 12 }).rotation.z = Math.PI / 2;
    addCyl(grp, 0.036, 0.036, 0.21, 0xf2ead0, x + 0.5, topY + 0.055, dz + 0.17, { seg: 10 }).rotation.z = Math.PI / 2;
    addCyl(grp, 0.02, 0.02, 0.222, 0xd94a2a, x + 0.5, topY + 0.055, dz + 0.17, { seg: 8 }).rotation.z = Math.PI / 2;
  } else if (kind === 'dirty_kb') {
    // 라면 국물 얼룩 + 과자 부스러기 + 빠진 키캡 2개(핑크 빈 자리)
    const spill = new T.Mesh(new T.CircleGeometry(0.25, 20), new T.MeshBasicMaterial({ color: 0xb5651d, transparent: true, opacity: 0.85 }));
    spill.rotation.x = -Math.PI / 2; spill.scale.set(1.25, 0.7, 1); spill.position.set(x - 0.06, topY + 0.012, dz + 0.15); spill.userData.noShadow = true; grp.add(spill);
    const spill2 = new T.Mesh(new T.CircleGeometry(0.11, 16), new T.MeshBasicMaterial({ color: 0xd98a2e, transparent: true, opacity: 0.9 }));
    spill2.rotation.x = -Math.PI / 2; spill2.position.set(x + 0.26, topY + 0.014, dz + 0.24); spill2.userData.noShadow = true; grp.add(spill2);
    for (let i = 0; i < 10; i++) {
      const cx = x - 0.62 + ((i * 37) % 100) / 100 * 1.15, cz = dz + 0.05 + ((i * 53) % 100) / 100 * 0.32;
      addBox(grp, 0.045, 0.026, 0.045, i % 2 ? 0xe8b34a : 0xd9932e, cx, topY + 0.018, cz);
    }
    addBox(grp, 0.075, 0.014, 0.075, 0xff3ea5, x - 0.19, topY + 0.02, dz + 0.2, { basic: true, opacity: 0.95 });
    addBox(grp, 0.075, 0.014, 0.075, 0xff3ea5, x + 0.16, topY + 0.02, dz + 0.2, { basic: true, opacity: 0.95 });
  } else if (kind === 'kid_spill') {
    // v6.0: 잼민이가 쏟은 콜라 웅덩이 + 굴러다니는 컵
    const spill = new T.Mesh(new T.CircleGeometry(0.3, 20), new T.MeshBasicMaterial({ color: 0x5a2a10, transparent: true, opacity: 0.9 }));
    spill.rotation.x = -Math.PI / 2; spill.scale.set(1.2, 0.72, 1); spill.position.set(x - 0.05, topY + 0.012, dz + 0.15); spill.userData.noShadow = true; grp.add(spill);
    const spill2 = new T.Mesh(new T.CircleGeometry(0.13, 14), new T.MeshBasicMaterial({ color: 0x7a3a18, transparent: true, opacity: 0.85 }));
    spill2.rotation.x = -Math.PI / 2; spill2.position.set(x + 0.34, topY + 0.014, dz + 0.24); spill2.userData.noShadow = true; grp.add(spill2);
    addCyl(grp, 0.06, 0.055, 0.17, 0xd93a3a, x + 0.46, topY + 0.085, dz + 0.12, { seg: 12 }).rotation.z = Math.PI / 2;
    addCyl(grp, 0.064, 0.064, 0.03, 0xffffff, x + 0.46, topY + 0.085, dz + 0.12, { seg: 12 }).rotation.z = Math.PI / 2;
  } else if (kind === 'aju_smelly') {
    // v6.0: 책상 위 한식 반찬통 + 냄새 솟는 뚝배기
    addCyl(grp, 0.16, 0.12, 0.12, 0x3a2a1a, x - 0.42, topY + 0.07, dz + 0.12, { seg: 12 });
    addCyl(grp, 0.13, 0.13, 0.02, 0xf2e6c8, x - 0.42, topY + 0.135, dz + 0.12, { seg: 12 });
    addCyl(grp, 0.14, 0.11, 0.09, 0xf2ede0, x + 0.32, topY + 0.055, dz + 0.16, { seg: 12 });
    addCyl(grp, 0.115, 0.115, 0.02, 0xd94a2a, x + 0.32, topY + 0.1, dz + 0.16, { seg: 12 });
  } else if (kind === 'adult_tab') {
    // 모니터 앞 모자이크 경고 오버레이 (선정적 이미지·문구 절대 없음 — 추상 픽셀 블록만)
    const mat = new T.MeshBasicMaterial({ map: mosaicWarningTexture(), transparent: true, depthWrite: false });   // v6.0: CanvasTexture 이중 래핑 수정 (texSubImage2D 콘솔 오류 제거)
    const plane = new T.Mesh(new T.PlaneGeometry(0.94, 0.54), mat);
    plane.position.set(x, 1.17, dz - 0.19);
    plane.rotation.x = -0.1;
    plane.userData.noShadow = true;
    grp.add(plane);
  }
  grp.visible = false;
  return grp;
}
function showVillainProps(seat, kind) {
  try {
    if (!seat._vprops) seat._vprops = {};
    if (!seat._vprops[kind]) { seat._vprops[kind] = buildVillainProps(seat, kind); scene.add(seat._vprops[kind]); }
    Object.keys(seat._vprops).forEach(function (k) { if (seat._vprops[k]) seat._vprops[k].visible = (k === kind); });
  } catch (e) {}
}
function hideVillainProps(seat) {
  if (!seat || !seat._vprops) return;
  try { Object.keys(seat._vprops).forEach(function (k) { if (seat._vprops[k]) seat._vprops[k].visible = false; }); } catch (e) {}
}

/* ---- 아줌마 R6 캐릭터로 교체 (파마머리 + 꽃무늬 조끼) ---- */
function swapCustomerChar(seat, c, look, opts) {
  try {
    if (c.group && c.group.parent) c.group.parent.remove(c.group);
    const nl = cloneLook(look);
    nl.shirtHex = look.shirtHex; nl.pantsHex = look.pantsHex;
    const g = buildChar(nl, opts || {});
    scene.add(g);
    c.look = nl; c.group = g; c.refs = g.userData.refs;
    poseSeated(c, seat);
  } catch (e) {}
}

/* ---- 빌런 스폰 (kind별 연출 + 말풍선 대사용 quoteT) ---- */
function spawnVillainAt(kind, seat, opts) {
  const c = seat && seat.customer;
  if (!c) return null;
  if (!VILLAIN_DEFS[kind]) kind = 'angry';
  const def = VILLAIN_DEFS[kind];
  const fam = VILLAIN_FAMILY[kind] || def.family || 'base';
  // v6.0.4: 빌런짓 동시 상한 = 1 (활성 villain/angry 1개) + 방문당 1회 — 이미 빌런짓 중이거나 했으면 중복 금지
  if (!canAddVillainActForSeat(seat)) return null;
  // v6.0.4: 입장 때 정해진 가족 유형과 다른 패밀리의 빌런짓은 절대 금지 (성인 손님이 잼민이로 변신하는 버그 방지!)
  if (!seatCanDoVillainKind(seat, kind, opts)) return null;
  c.villainFamily = fam;   // 이 손님은 퇴장까지 '빌런 손님' 유형 (음식 2 · 민원 2 · 빌런짓 1)
  c.villainActsTotal = (c.villainActsTotal || 0) + 1;
  const dur = S.cfg.angryDur;
  S.stats.villains = (S.stats.villains || 0) + 1;
  S.angries++;
  if (kind === 'angry') {
    c.angry = { t: dur, dur: dur, gauge: 0, max: 3, lastTap: 0 };
    setCharFace(c, 'angry');
    Sound.slam(); shakeStage(); flash('red', 0.75);
    toast('💢 ' + seat.id + '번석 손님이 키보드를 탕탕!!', 'bad', 1500);
    spawnFloat('쾅!', seatOrderPos(seat), '#ff7b88', 0.9);
    return { kind: kind, seatId: seat.id };
  }
  const v = { kind: kind, t: dur, dur: dur, quoteT: 4.4, state: 'active', seatId: seat.id };
  c.villain = v;
  if (kind === 'outside_food') {
    // v6.0.4: 아줌마 외형은 입장 때 이미 고정(aju 가족 손님만 여기 온다) — 여기서 외형을 갈아끼우지 않는다!
    // 아줌마는 자리에서 벌떡 일어나 옆 통로에 서서 반찬통을 흔들며 항의! (꽃무늬 조끼·파마머리·화난 표정이 한눈에)
    const ajx = seat.x + (seat.x < -3.4 ? 1.62 : -1.62), ajz = seat.z + 0.35;
    let ap = circleFree(ajx, ajz, 0.26) ? { x: ajx, z: ajz } : { x: seat.sx, z: seat.sz };
    v.homeX = ap.x; v.homeZ = ap.z;
    c.x = v.homeX; c.z = v.homeZ; c.yaw = 0.15;
    try { c.group.position.set(c.x, 0, c.z); c.group.rotation.y = 0.15; c.refs.legL.rotation.x = 0; c.refs.legR.rotation.x = 0; } catch (e) {}
    setCharFace(c, 'angry');
    showVillainProps(seat, 'outside_food');
    Sound.slam(); shakeStage(); flash('red', 0.6);
    toast('🍱 ' + seat.id + '번석 아줌마: “' + def.quote + '”', 'bad', 1900);
    spawnFloat('🍱 외부음식!', seatOrderPos(seat), '#ffb347', 0.95);
  } else if (kind === 'dirty_kb') {
    setCharFace(c, 'angry');
    showVillainProps(seat, 'dirty_kb');
    Sound.slam(); shakeStage(); flash('red', 0.6);
    toast('⌨️ ' + seat.id + '번석: “' + def.quote + '”', 'bad', 1900);
    spawnFloat('🍜 국물!', seatOrderPos(seat), '#ffb347', 0.95);
  } else if (kind === 'game_tilt') {
    setCharFace(c, 'angry');
    Sound.slam(); shakeStage(); flash('red', 0.75);
    toast('🎮 ' + seat.id + '번석: “' + def.quote + '”', 'bad', 1900);
    spawnFloat('💥 쾅!', seatOrderPos(seat), '#ff7b88', 0.95);
  } else if (kind === 'adult_tab') {
    setCharFace(c, 'angry');
    showVillainProps(seat, 'adult_tab');
    Sound.alarm(); flash('red', 0.6);
    toast('🚨 ' + seat.id + '번석: “' + def.quote + '”', 'bad', 1900);
    spawnFloat('🚨 유해 사이트 감지!', seatOrderPos(seat), '#ff7b88', 1.0);
  } else if (kind === 'running_kid') {
    // 작은 체형(키 축소 R6) 꼬마가 통로를 신나게 질주! (v5.5.1: 22시 이후 희귀 '몰래 들어온 잼민이'는 검정 비니 + 어두운 후드로 변장)
    v.kidWp = null; v.kidRuns = 0;
    v.sneak = !!(opts && opts.sneak);
    if (v.sneak) v.quote = pick(SNEAK_KID_QUOTES);   // v6.0.4: 몰래 잼민이는 입장 때부터 비니+꼬마 모습(정문 잠입) — 외형 변신 없음!
    c.x = seat.sx; c.z = seat.sz;
    c.group.position.set(c.x, 0, c.z);
    applyCustomerIdentityScale(c);   // v6.0.4: 손님 정체성 스케일 유지 (잼민이 0.62 · 성인 1.0)
    try { c.refs.legL.rotation.x = 0; c.refs.legR.rotation.x = 0; c.refs.armL.rotation.x = 0; c.refs.armR.rotation.x = 0; } catch (e) {}
    kidPickWaypoint(c, v);
    Sound.doorBell(); flash('gold', 0.3);
    if (v.sneak) {
      toast('🥷 ' + seat.id + '번석 몰래 들어온 잼민이: “' + v.quote + '”', 'bad', 1900);
      spawnFloat('🥷 몰래 들어왔다!', [c.x, 1.15, c.z], '#b9a7ff', 1.0);
    } else {
      toast('🏃 ' + seat.id + '번석 잼민이: “' + def.quote + '”', 'bad', 1900);
      spawnFloat('🏃 우와아아!', [c.x, 1.15, c.z], '#ffe14d', 1.0);
    }
  } else {
    spawnFamilyVillain(kind, seat, c, v, def);
  }
  return { kind: kind, seatId: seat.id, sneak: !!v.sneak };
}

/* ---- v6.0: 패밀리 빌런(잼민이 · 아줌마 · 비행청소년) 외형/등장 연출 ---- */
/* v6.0.4 (#16010): 예전 '빌런 스폰 시 손님 외형을 갈아끼우던' applyKidFormV6/applyAjummaFormV6/applyTeenFormV6 는 삭제 — 정체성은 입장 때 고정! */
function kidHideSpot(seat) {
  const cands = [
    { x: seat.sx + 0.82, z: seat.sz + 0.08 }, { x: seat.sx - 0.82, z: seat.sz + 0.08 },
    { x: seat.sx, z: seat.sz + 0.5 }, { x: -0.75, z: seat.sz },
    { x: -2.55, z: 3.8 }, { x: -1.05, z: 8.05 }, { x: -3.35, z: 5.35 }
  ];
  const start = rndInt(0, cands.length - 1);
  for (let i = 0; i < cands.length; i++) {
    const p = cands[(start + i) % cands.length];
    if (circleFree(p.x, p.z, 0.24) && !pointBlocked(p.x, p.z)) return p;
  }
  return { x: seat.sx, z: seat.sz };
}
function spawnFamilyVillain(kind, seat, c, v, def) {
  const fam = VILLAIN_FAMILY[kind] || 'base';
  Sound.slam(); shakeStage(); flash('red', 0.55);
  if (fam === 'kid') {
    // v6.0.4: 잼민이 외형은 입장 때 이미 고정(kid 가족 손님만 여기 온다) — 변신 없음!
    if (kind === 'kid_hide') {
      const hp = kidHideSpot(seat);
      c.x = hp.x; c.z = hp.z; c.yaw = 0.25;
      try { c.group.position.set(c.x, 0, c.z); c.group.rotation.y = 0.25; c.refs.legL.rotation.x = -1.25; c.refs.legR.rotation.x = -1.25; } catch (e) {}
      v.hideX = hp.x; v.hideZ = hp.z;
      toast('🕵️ ' + seat.id + '번 잼민이: “' + def.quote + '” — 어딘가에 숨었어요!', 'bad', 1900);
      spawnFloat('🕵️ 숨었다!', [hp.x, 1.05, hp.z], '#ffe14d', 1.1);
    } else if (kind === 'kid_bother') {
      c.x = alba.x + 0.36; c.z = alba.z + 0.1;
      try { c.group.position.set(c.x, 0, c.z); c.refs.legL.rotation.x = 0; c.refs.legR.rotation.x = 0; } catch (e) {}
      v.cling = true;
      toast('🐛 ' + seat.id + '번 잼민이: “' + def.quote + '” — 알바에게 달라붙었어요!', 'bad', 1900);
      spawnFloat('🐛 달라붙음!', [c.x, 1.12, c.z], '#ffe14d', 1.1);
    } else if (kind === 'kid_block') {
      c.x = seat.sx; c.z = seat.sz; c.yaw = Math.PI;
      try { c.group.position.set(c.x, 0, c.z); c.group.rotation.y = Math.PI; c.refs.legL.rotation.x = 0; c.refs.legR.rotation.x = 0; } catch (e) {}
      toast('🚧 ' + seat.id + '번 잼민이: “' + def.quote + '” — 통로를 가로막았어요!', 'bad', 1900);
      spawnFloat('🚧 길막!', [c.x, 1.05, c.z], '#ffe14d', 1.1);
    } else if (kind === 'kid_math') {
      setCharFace(c, 'normal');
      v.mathA = rndInt(2, 9); v.mathB = rndInt(2, 9);
      toast('🔢 ' + seat.id + '번 잼민이: “형아 ' + v.mathA + ' + ' + v.mathB + '은?”', 'bad', 1900);
      spawnFloat('🔢 수학 퀴즈!', seatOrderPos(seat), '#ffe14d', 0.95);
    } else { // kid_spill
      setCharFace(c, 'angry');
      showVillainProps(seat, 'kid_spill');
      toast('🥤 ' + seat.id + '번 잼민이: “' + def.quote + '”', 'bad', 1900);
      spawnFloat('🥤 콜라 쏟음!', seatOrderPos(seat), '#ffe14d', 0.95);
    }
    return;
  }
  if (fam === 'aju') {
    // v6.0.4: 아줌마 외형은 입장 때 이미 고정(aju 가족 손님만) — 변신 없음!
    if (kind === 'aju_smelly') {
      v.dish = pick(['홍어', '김치', '청국장']);
      v.dishIcon = v.dish === '홍어' ? '🐟' : (v.dish === '김치' ? '🥬' : '🥘');
      v.quote = v.dish + ' 냄새가 어때? 맛있지~';
      const ax = seat.x + (seat.x < -3.4 ? 1.62 : -1.62), az = seat.z + 0.35;
      const ap = circleFree(ax, az, 0.26) ? { x: ax, z: az } : { x: seat.sx, z: seat.sz };
      c.x = ap.x; c.z = ap.z; v.homeX = ap.x; v.homeZ = ap.z;
      try { c.group.position.set(c.x, 0, c.z); c.refs.legL.rotation.x = 0; c.refs.legR.rotation.x = 0; } catch (e) {}
      setCharFace(c, 'angry');
      showVillainProps(seat, 'aju_smelly');
      toast('🐟 ' + seat.id + '번 아줌마: “' + v.quote + '” (' + v.dish + '!)', 'bad', 1900);
      spawnFloat(v.dishIcon + ' ' + v.dish + ' 냄새!', seatOrderPos(seat), '#ffb347', 0.95);
    } else if (kind === 'aju_burp') {
      setCharFace(c, 'angry');
      toast('🤢 ' + seat.id + '번 아줌마: “' + def.quote + '”', 'bad', 1900);
      spawnFloat('🤢 꺼어억!', seatOrderPos(seat), '#ffb347', 0.95);
    } else if (kind === 'aju_hint') {
      setCharFace(c, 'angry');
      toast('🗣️ ' + seat.id + '번 아줌마: “' + def.quote + '”', 'bad', 1900);
      spawnFloat('🗣️ 훈수!', seatOrderPos(seat), '#ffb347', 0.95);
    } else { // aju_snore
      setCharFace(c, 'normal');
      toast('😴 ' + seat.id + '번 아줌마: “' + def.quote + '”', 'bad', 1900);
      spawnFloat('💤 쿨쿨...', seatOrderPos(seat), '#9fe8ff', 0.95);
    }
    return;
  }
  if (fam === 'teen') {
    // v6.0.4: 비행청소년 외형은 입장 때 이미 고정(teen 가족 손님만) — 변신 없음!
    setCharFace(c, 'angry');
    toast(def.icon + ' ' + seat.id + '번 비행청소년: “' + def.quote + '”', 'bad', 1900);
    spawnFloat(def.icon + ' ' + def.short, seatOrderPos(seat), '#ff7b88', 0.95);
    return;
  }
  // v6.0.2 (#15910): 📹 BJ 방송 빌런 패밀리
  if (fam === 'bj') {
    if (kind === 'bj_weird') showVillainProps(seat, 'adult_tab');
    setCharFace(c, 'angry');
    toast('📹 ' + seat.id + '번 BJ: “' + def.quote + '”', 'bad', 1900);
    spawnFloat(def.icon + ' ' + def.short, seatOrderPos(seat), '#c9b3ff', 0.95);
    return;
  }
  // v6.0.2 (#15910): 💑 커플 빌런 — 나란히 앉아 하트 둥둥 ("그냥 기분이 나쁨")
  if (fam === 'couple') {
    setCharFace(c, 'angry');
    toast('💑 ' + seat.id + '번 커플: “' + def.quote + '”', 'bad', 1900);
    spawnFloat('💑💕 커플 빌런!', seatOrderPos(seat), '#ff8fd0', 0.95);
    return;
  }
}

/* ---- 잼민이 웨이포인트 선택 + 경로 (COLLIDERS 준수) ---- */
function kidPickWaypoint(c, v) {
  const list = KID_WAYPOINTS;
  if (!list.length) return;
  let pickP = list[0];
  for (let tries = 0; tries < 14; tries++) {
    const p = list[Math.floor(Math.random() * list.length)];
    if (!v.kidWp || dist2(p.x, p.z, v.kidWp.x, v.kidWp.z) > 2.4) { pickP = p; break; }
  }
  v.kidWp = pickP;
  c.path = findPath(c.x, c.z, pickP.x, pickP.z);
  if (!c.path || !c.path.length) c.path = [{ x: pickP.x, z: pickP.z }];
  v.kidRuns = (v.kidRuns || 0) + 1;
}

/* ---- 빌런 대응 성공: 보상(진정 보너스 ₩2,000 · 🥷 몰래 잼민이 단속 보너스 ₩3,000) + 콤보 +1 ---- */
function villainSuccess(seat) {
  const c = seat && seat.customer;
  const v = c && c.villain;
  if (!v) return false;
  const def = villainDefOf(v);
  const isSneak = v.kind === 'running_kid' && !!v.sneak;
  const bonus = isSneak ? SNEAK_KID_BONUS : 2000;
  S.angries = Math.max(0, S.angries - 1);
  S.stats.calmed++;
  if (isSneak) S.stats.sneakCaught = (S.stats.sneakCaught || 0) + 1;
  S.combo++;
  S.maxCombo = Math.max(S.maxCombo, S.combo);
  updateComboHud();
  try { Sound.calmDone(); Sound.coin(); } catch (e) {}
  flash('gold', 0.8);
  const fx = (v.kind === 'running_kid') ? c.x : seat.x;
  const fz = (v.kind === 'running_kid') ? c.z : seat.z;
  spawnFloat('✨ ' + def.successShort + '!', [fx, (v.kind === 'running_kid' ? 1.45 : 1.95), fz], '#7dffc4', 1.25);
  toast('🎉 ' + seat.id + '번 [' + def.name + '] ' + (isSneak ? '현장 적발! 퇴실 완료!' : '대응 성공!') + ' 보너스 +' + fmtWon(bonus) + ' · 🔥 ' + S.combo + '콤보', 'gold', 1900);
  hideVillainProps(seat);
  if (v.kind === 'running_kid') {
    if (isSneak) {
      // v5.5.1: 🥷 몰래 들어온 잼민이 — 원래 자리가 아니라 입구(문) 쪽으로 쪼르르 걸어 나가 퇴장! (손님 객체·좌석 비움까지 정상 퇴실 처리)
      try { spawnFloat('🥷 쪼르르~ 퇴장!', [c.x, 1.05, c.z], '#b9a7ff', 1.0); } catch (e) {}
      startLeaving(seat, 'sneak', true);
      return true;
    }
    v.state = 'returning'; v.t = 0;
    c.path = findPath(c.x, c.z, seat.sx, seat.sz);
    c.path.push({ x: seat.x, z: seat.z });
    setCharFace(c, 'normal');
    return true;
  }
  c.villain = null;
  setCharFace(c, 'normal');
  const famS = VILLAIN_FAMILY[v.kind] || 'base';
  if (v.kind === 'outside_food' || v.kind === 'aju_smelly' || famS === 'kid' || famS === 'teen') {   // 정중히 안내 후 다시 자리로 (v6.0.4: 정체성 스케일 유지 — 잼민이는 꼬마 그대로!)
    try {
      applyCustomerIdentityScale(c);
      c.x = seat.x; c.z = seat.z; c.yaw = Math.PI; c.group.position.set(seat.x, SEAT_Y, seat.z); poseSeated(c, seat);
    } catch (e) {}
  }
  if (v.kind === 'game_tilt' || v.kind === 'adult_tab' || v.kind === 'bj_weird') { try { seat.monGlowMat.opacity = 0; } catch (e) {} }
  return true;
}

/* ---- 빌런 대응 실패 (시간 초과): 멘탈 -1 + 콤보 리셋 + 손님 퇴장 ---- */
function villainFail(seat) {
  const c = seat && seat.customer;
  const v = c && c.villain;
  if (!v) return;
  const def = villainDefOf(v);
  S.angries = Math.max(0, S.angries - 1);
  S.stats.calmMissed++;
  S.combo = 0; updateComboHud();
  try { if (Vil.active && Vil.seat === seat) closeVillainModal(false); } catch (e) {}
  try { Sound.slam(); Sound.fail(); } catch (e) {}
  shakeStage(); flash('red', 1);
  toast('😱 ' + seat.id + '번 [' + def.name + '] ' + (v.sneak ? '단속 실패!' : '대응 실패!') + ' 멘탈 -1', 'bad', 1900);
  c.villain = null;
  hideVillainProps(seat);
  applyCustomerIdentityScale(c);   // v6.0.4: 외형·스케일은 입장 때 그대로 유지
  if (v.kind === 'running_kid' && v.sneak && v.origLook) { try { swapCustomerChar(seat, c, v.origLook, {}); } catch (e) {} }
  startLeaving(seat, 'villain');
  loseMental(1);
  addUnhappy('villain_fail');
}

/* ---- 매 프레임: 빌런 좌석 업데이트 (updateSeats에서 c.villain이면 여기로) ---- */
function updateVillainSeat(seat, c, dt) {
  const v = c.villain;
  if (!v) return;
  if (v.quoteT > 0) v.quoteT = Math.max(0, v.quoteT - dt);
  const refs = c.refs;
  if (v.kind === 'running_kid') {
    if (v.state === 'returning') {
      const done = moveWalker(c, dt, 2.5);
      animateWalker(c, dt, !done);
      // 마지막 의자 착석 구간(serve 지점 근처)은 입장 손님과 동일하게 직선 착석 — 그 전까지는 COLLIDERS 준수!
      const nearHome = dist2(c.x, c.z, seat.sx, seat.sz) < 1.35;
      if (!nearHome && !circleFree(c.x, c.z, 0.12)) { const q = resolveCircle(c.x, c.z, 0.14); c.x = q.x; c.z = q.z; c.group.position.set(c.x, 0, c.z); }
      if (done) {
        applyCustomerIdentityScale(c);   // v6.0.4: 잼민이는 꼬마 체형 그대로 자리로 복귀
        c.villain = null;
        setCharFace(c, 'normal');
        poseSeated(c, seat);
        S.kidPenetrationMax = S.kidPenetrationMax || 0;
        spawnFloat('😅 다시 자리로~', [seat.x, 1.75, seat.z], '#9fe8ff', 1.0);
      }
      return;
    }
    // 통로 질주 중
    v.t -= dt;
    if (!v.kidWp || !c.path || !c.path.length) kidPickWaypoint(c, v);
    let done = false;
    try { done = moveWalker(c, dt, 2.65); animateWalker(c, dt, !done); } catch (e) {}
    // COLLIDERS 단일 물리: 원-대-사각형 push-out (책상·가구 관통 0!)
    if (!circleFree(c.x, c.z, 0.12)) {
      const q = resolveCircle(c.x, c.z, 0.14);
      c.x = q.x; c.z = q.z;
      c.group.position.set(c.x, 0, c.z);
    }
    // 관통 계측(검증용): kid 중심이 어떤 COLLIDER 안에도 들어가지 않았는지
    if (pointBlocked(c.x, c.z)) S.kidPenetrationMax = (S.kidPenetrationMax || 0) + 1;
    if (done) kidPickWaypoint(c, v);
    if (v.t <= 0) { villainFail(seat); return; }
    return;
  }
  // 좌석 빌런 공통 — 대응 유예 타이머
  v.t -= dt;
  if (v.kind === 'outside_food') {
    // 아줌마: 통로에 서서 알바 쪽을 바라보며 반찬통 흔들며 손사래
    const w = Math.sin(S.tNow * 9);
    refs.armR.rotation.x = -1.25 + w * 0.3; refs.armL.rotation.x = -0.35 - w * 0.12;
    refs.armR.rotation.z = -0.15; refs.armL.rotation.z = 0.15;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
    const dxa = alba.x - c.x, dza = alba.z - c.z;
    const ty = (Math.hypot(dxa, dza) < 2.8 && dza > -0.3) ? Math.atan2(dxa, dza) : 0.15;
    c.group.rotation.y = angleLerp(c.group.rotation.y, ty, Math.min(1, dt * 8));
    c.group.position.set(c.x, Math.abs(Math.sin(S.tNow * 5)) * 0.025, c.z);
  } else if (v.kind === 'dirty_kb') {
    // 딴청 피우며 휘적휘적
    const w = Math.sin(S.tNow * 5.5);
    refs.armR.rotation.x = -0.75 + w * 0.45; refs.armL.rotation.x = -0.5 - w * 0.3;
    if (refs.headGrp) refs.headGrp.rotation.y = Math.sin(S.tNow * 2.2) * 0.35;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 4)) * 0.012;
  } else if (v.kind === 'game_tilt') {
    // 책상 쾅쾅 + 몸 부르르
    const slam = Math.abs(Math.sin(S.tNow * 19));
    refs.armR.rotation.x = -0.5 - slam * 1.6; refs.armL.rotation.x = -0.5 - Math.abs(Math.cos(S.tNow * 19)) * 0.7;
    c.group.position.x = seat.x + Math.sin(S.tNow * 46) * 0.025;
    c.group.position.y = SEAT_Y;
    try { seat.monGlowMat.color.setHex(0xff3040); seat.monGlowMat.opacity = 0.32 + Math.abs(Math.sin(S.tNow * 16)) * 0.5; } catch (e) {}
  } else if (v.kind === 'adult_tab') {
    // 모니터 모자이크 + 경고 깜빡임 — 당황해서 손 흔들기
    const blink = 0.5 + 0.5 * Math.abs(Math.sin(S.tNow * 8));
    try { seat.monGlowMat.color.setHex(0xff3ea5); seat.monGlowMat.opacity = 0.35 + blink * 0.45; } catch (e) {}
    refs.armR.rotation.x = -1.0 + Math.sin(S.tNow * 11) * 0.25; refs.armL.rotation.x = -0.7;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 6)) * 0.02;
  } else if (v.kind === 'kid_bother') {
    // 알바 주위를 빙글빙글 돌며 달라붙어 폴짝폴짝
    c.x = alba.x + Math.cos(S.tNow * 2.2) * 0.36; c.z = alba.z + Math.sin(S.tNow * 2.2) * 0.36;
    c.group.position.set(c.x, Math.abs(Math.sin(S.tNow * 8)) * 0.05, c.z);
    c.group.rotation.y = angleLerp(c.group.rotation.y, Math.atan2(alba.x - c.x, alba.z - c.z), dt * 10);
    refs.armL.rotation.x = -1.5 + Math.sin(S.tNow * 10) * 0.4; refs.armR.rotation.x = -1.5 - Math.sin(S.tNow * 10) * 0.4;
    refs.legL.rotation.x = 0; refs.legR.rotation.x = 0;
  } else if (v.kind === 'kid_hide') {
    // 숨죽이고 웅크린 채 가끔 빼꼼
    c.group.position.set(c.x, 0, c.z);
    refs.armL.rotation.x = -0.2 + Math.sin(S.tNow * 3) * 0.12; refs.armR.rotation.x = -0.2 + Math.sin(S.tNow * 3 + 1) * 0.12;
    refs.legL.rotation.x = -1.25; refs.legR.rotation.x = -1.25;
    c.group.rotation.y = Math.sin(S.tNow * 1.8) * 0.25;
  } else if (v.kind === 'kid_block') {
    // 길 한가운데 팔짱 끼고 버티기
    c.group.position.set(c.x, Math.abs(Math.sin(S.tNow * 4)) * 0.02, c.z);
    refs.armL.rotation.x = -1.15; refs.armR.rotation.x = -1.15; refs.armL.rotation.z = 0.5; refs.armR.rotation.z = -0.5;
    c.group.rotation.y = angleLerp(c.group.rotation.y, Math.atan2(alba.x - c.x, alba.z - c.z), dt * 8);
  } else if (v.kind === 'aju_smelly') {
    // 부채질하며 냄새 확산
    refs.armR.rotation.x = -1.2 + Math.sin(S.tNow * 6) * 0.35; refs.armL.rotation.x = -0.4;
    c.group.position.set(c.x, Math.abs(Math.sin(S.tNow * 4)) * 0.02, c.z);
    c.group.rotation.y = angleLerp(c.group.rotation.y, 0.1, dt * 6);
  } else if (v.kind === 'aju_snore') {
    refs.armL.rotation.x = -0.5; refs.armR.rotation.x = -0.5;
    if (refs.headGrp) refs.headGrp.rotation.x = 0.35 + Math.sin(S.tNow * 1.7) * 0.12;
    c.group.position.y = SEAT_Y + Math.sin(S.tNow * 1.7) * 0.015;
  } else if (v.kind === 'aju_burp') {
    const wb = Math.abs(Math.sin(S.tNow * 3.5));
    if (refs.headGrp) refs.headGrp.rotation.x = -0.1 + wb * 0.18;
    refs.armR.rotation.x = -0.5; refs.armL.rotation.x = -0.5;
    c.group.position.y = SEAT_Y + wb * 0.02;
  } else if (v.kind === 'aju_hint') {
    const wh = Math.sin(S.tNow * 7);
    refs.armR.rotation.x = -1.0 + wh * 0.35; refs.armL.rotation.x = -0.5;
    if (refs.headGrp) refs.headGrp.rotation.y = Math.sin(S.tNow * 2.5) * 0.3;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 5)) * 0.012;
  } else if (v.kind === 'teen_curse' || v.kind === 'teen_loud' || v.kind === 'teen_bother') {
    const wt = Math.sin(S.tNow * (v.kind === 'teen_loud' ? 7 : 9));
    refs.armR.rotation.x = -0.8 + wt * 0.5; refs.armL.rotation.x = -0.6 - wt * 0.3;
    if (refs.headGrp) refs.headGrp.rotation.y = Math.sin(S.tNow * 3) * 0.3;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 6)) * 0.015;
  } else if (v.kind === 'teen_extort' || v.kind === 'teen_fight') {
    const slamT = Math.abs(Math.sin(S.tNow * 17));
    refs.armR.rotation.x = -0.5 - slamT * 1.4; refs.armL.rotation.x = -0.5 - Math.abs(Math.cos(S.tNow * 17)) * 0.6;
    c.group.position.x = seat.x + Math.sin(S.tNow * 40) * 0.02; c.group.position.y = SEAT_Y;
  } else if (v.kind === 'bj_dance') {
    // 갑자기 막춤! 양팔 흔들며 들썩들썩
    const wd = Math.sin(S.tNow * 9);
    refs.armR.rotation.x = -1.4 + wd * 0.8; refs.armL.rotation.x = -1.4 - wd * 0.8;
    refs.armR.rotation.z = -0.5 + wd * 0.4; refs.armL.rotation.z = 0.5 + wd * 0.4;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 9)) * 0.06;
    c.group.rotation.y = Math.sin(S.tNow * 4.5) * 0.25;
  } else if (v.kind === 'bj_throw') {
    // 캔 던지는 팔 동작
    const wt = Math.abs(Math.sin(S.tNow * 6));
    refs.armR.rotation.x = -0.4 - wt * 1.8; refs.armL.rotation.x = -0.5;
    c.group.position.y = SEAT_Y + wt * 0.02;
  } else if (v.kind === 'bj_weird') {
    // 모니터 모자이크 + 방송 경고 깜빡임
    const blink = 0.5 + 0.5 * Math.abs(Math.sin(S.tNow * 8));
    try { seat.monGlowMat.color.setHex(0xb06bff); seat.monGlowMat.opacity = 0.35 + blink * 0.45; } catch (e) {}
    refs.armR.rotation.x = -1.0 + Math.sin(S.tNow * 9) * 0.25; refs.armL.rotation.x = -0.7;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 6)) * 0.02;
  } else if (v.kind === 'bj_noise') {
    // 헤드셋 끼고 고개 폭풍 끄덕임
    if (refs.headGrp) refs.headGrp.rotation.x = 0.1 + Math.abs(Math.sin(S.tNow * 10)) * 0.25;
    refs.armR.rotation.x = -0.9 + Math.sin(S.tNow * 8) * 0.3; refs.armL.rotation.x = -0.5;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 8)) * 0.02;
  } else if (v.kind === 'couple_annoy') {
    // 토라진 표정으로 팔짱 + 들썩들썩
    refs.armR.rotation.x = -1.05; refs.armL.rotation.x = -1.05; refs.armL.rotation.z = 0.35; refs.armR.rotation.z = -0.35;
    if (refs.headGrp) refs.headGrp.rotation.y = Math.sin(S.tNow * 2.4) * 0.2;
    c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 3.5)) * 0.015;
  }
  if (v.t <= 0) { villainFail(seat); return; }
}

/* ---- 디버그/검증용: 특정 kind·좌석으로 강제 스폰 ---- */
function debugSpawnVillain(kind, seatId) {
  if (S.mode !== 'playing') return null;
  let seat = seatId ? W.seats[seatId - 1] : null;
  if (!seat) { const cs = newVillainCandidates(); if (!cs.length) return null; seat = pick(cs); }
  const c = seat && seat.customer;
  if (!c) return null;
  if (c.angry) { c.angry = null; S.angries = Math.max(0, S.angries - 1); setCharFace(c, 'normal'); }
  if (c.villain) {
    const pv = c.villain;
    c.villain = null; S.angries = Math.max(0, S.angries - 1); hideVillainProps(seat);
    try { applyCustomerIdentityScale(c); c.x = seat.x; c.z = seat.z; c.group.position.set(seat.x, SEAT_Y, seat.z); } catch (e) {}
    if (pv.kind === 'running_kid' && pv.sneak && pv.origLook) { try { swapCustomerChar(seat, c, pv.origLook, {}); } catch (e) {} } else { try { poseSeated(c, seat); } catch (e) {} }
  }
  if (kind === 'sneak_kid') return spawnVillainAt('running_kid', seat, { sneak: true });
  return spawnVillainAt(kind || nextVillainKind(), seat);
}
function angryFail(seat) {
  const c = seat.customer;
  if (!c || !c.angry) return;
  c.angry = null;
  S.angries = Math.max(0, S.angries - 1);
  S.stats.calmMissed++;
  S.combo = 0; updateComboHud();
  Sound.slam(); shakeStage(); flash('red', 1);
  const order = seat.order;
  if (order) cancelOrder(order);
  toast('😱 ' + seat.id + '번 진상 진정 실패! 멘탈 -1', 'bad', 1700);
  startLeaving(seat, 'angry');
  loseMental(1);
  addUnhappy('angry_fail');
}
function calmInteract(seat) {
  const c = seat.customer;
  if (!c || !c.angry) return;
  if (albaDist(seat.sx, seat.sz) > INTERACT_R) { toast('💢 ' + seat.id + '번 진상 손님에게 가까이!', '', 1000); return; }
  alba.calmSeatId = seat.id;
  Sound.tap();
  calmTap(seat);
}
function calmTap(seat) {
  const c = seat.customer;
  if (!c || !c.angry) return;
  const now = performance.now();
  if (now - c.angry.lastTap < 170) return;
  c.angry.lastTap = now;
  c.angry.gauge = Math.min(c.angry.max, c.angry.gauge + 1);
  Sound.calmTick();
  spawnFloat(['🥤 콜라!', '🍹 진정!', '😤 흠...'][Math.min(2, c.angry.gauge - 1)], seatOrderPos(seat), '#ffe14d', 0.7);
  if (c.angry.gauge >= c.angry.max) {
    c.angry = null;
    setCharFace(c, 'normal');
    S.angries = Math.max(0, S.angries - 1);
    S.stats.calmed++;
    alba.calmSeatId = null;
    Sound.calmDone(); flash('gold', 0.8);
    spawnFloat('😊 진정 완료!', seatOrderPos(seat), '#7dffc4', 1.2);
    toast('😊 진상 진정 성공! 보너스 +₩2,000', 'gold', 1500);
  }
}

/* ---------------------------------------------------------
   멘탈
   --------------------------------------------------------- */
function loseMental(n) {
  if (S.mode !== 'playing') return;
  S.mental = Math.max(0, S.mental - n);
  updateHeartsHud(true);
  if (S.mental <= 0) endShift('fired');
}
/* v6.0.2 (#15931): 불만/실패 누적 압박 — 빌런 방치·미해결 민원·음식 환불·기다리다 나간 손님 등이 3회 쌓일 때마다 추가로 멘탈 -1! */
function addUnhappy(why) {
  if (S.mode !== 'playing') return;
  S.unhappyN = (S.unhappyN || 0) + 1;
  if (S.unhappyN >= 3) {
    S.unhappyN = 0;
    try { toast('😵 손님 불만이 쌓여서 멘탈 -1!', 'bad', 2200); } catch (e) {}
    try { flash('red', 0.75); shakeStage(); } catch (e) {}
    loseMental(1);
  }
}

/* =========================================================
   알바 행동 실행
   ========================================================= */
function runAlbaAction(step) {
  const d = step.data || {};
  if (step.act === 'takeOrder') {
    const seat = S.seats[d.seatId - 1];
    if (seat.state === 'ordering' && seat.order && seat.customer && !seat.customer.angry) {
      seat.order.status = 'queued';
      seat.state = 'waiting';
      Sound.ui();
      spawnFloat('📝 주문 접수!', seatOrderPos(seat), '#9fe8ff', 0.85);
      toast('📝 ' + seat.id + '번 주문 접수! 주방 조리대를 탭!', 'gold', 1200);
    }
  } else if (step.act === 'startCook') {
    const order = S.orders.find((o) => o.id === d.orderId);
    if (!order || order.status !== 'queued') { toast('주문이 사라졌어요!', 'bad', 900); return; }
    const b = freeBurner();
    if (b < 0) { toast('🔥 화구가 꽉 찼어요!', 'bad', 1000); return; }
    const burner = W.burners[b];
    order.status = 'cooking'; order.burner = b; order.progress = 0;
    burner.cooking = order;
    burner.ringMat.color.setHex(order.item.cat === 'drink' ? 0x2a7fb8 : 0xff8a1a);
    Sound.ui();
    spawnFloat(order.item.icon + ' 조리 시작!', [burner.x, 1.5, burner.z], order.item.accent || '#ffb347', 0.8);
    if (order.item.cat !== 'drink') { burner.glowMat.opacity = 0.5; }
    openCookModal(order);
  } else if (step.act === 'pickupReady') {
    const order = S.orders.find((o) => o.id === d.orderId);
    if (!order || order.status !== 'ready') { toast('접시에 음식이 없어요!', 'bad', 900); return; }
    if (carryCount() >= CARRY_MAX) { toast('🍽️ 쟁반이 가득 찼어요! (' + carryCount() + '/' + CARRY_MAX + ')', 'bad', 1000); return; }
    doPickup(order);
  } else if (step.act === 'deliver') {
    const seat = S.seats[d.seatId - 1];
    const order = S.orders.find((o) => o.id === d.orderId);
    // v6.0 (#15553): 쟁반 안에서 이 좌석과 일치하는 아이템 자동 서빙
    const co = findCarriedForSeat(seat) || (alba.carryTray.indexOf(order) >= 0 ? order : null);
    if (co && seat.state === 'waiting') doDeliver(seat, co);
    else if (carryCount() > 0) dropCarry();
  } else if (step.act === 'clean') {
    const seat = S.seats[d.seatId - 1];
    if (seat.state === 'dirty') doClean(seat);
  } else if (step.act === 'calmEngage') {
    const seat = S.seats[d.seatId - 1];
    if (seat.customer && seat.customer.angry) {
      alba.calmSeatId = seat.id;
      toast('🥤 손님을 콕콕 탭해서 진정시키자! (3번!)', 'gold', 1200);
    }
  } else if (step.act === 'resolveComplaint') {
    const comp = S.complaints.find(function (c) { return c.id === d.cid; });
    if (comp && comp.status === 'queued') resolveComplaint(comp.id, null);
    else toast('✅ 이미 해결된 민원이에요!', '', 900);
  } else if (step.act === 'openID') {
    const g = S.guests.find((x) => x.id === d.guestId);
    if (g && g.state === 'waiting') openIDModal(g, 'door');
    else toast('👀 손님이 이미 떠났어요!', '', 900);
  } else if (step.act === 'checkSeat') {
    const seat = S.seats[d.seatId - 1];
    if (seat && seat.customer && seat.customer.check && !seat.customer.check.done) openIDModal(seat.customer, 'seat');
    else toast('✅ 이미 검사가 끝난 손님이에요!', '', 900);
  } else if (step.act === 'kiosk') {
    Sound.coin();
    spawnFloat('💳 무인 결제 키오스크 · 1시간 1,500원!', [alba.x, 1.62, alba.z], '#7dffc4', 1.1);
    toast('💳 키오스크: 요금 충전 · 시간 선택 · 카드 결제 OK!', 'good', 1200);
  } else if (step.act === 'counter') {
    try { Sound.bell(); } catch (e) {}
    spawnFloat('🧾 카운터 POS!', [alba.x, 1.9, alba.z], '#9fe8ff', 0.9);
    if (posQueue().length) { openPosDrawer(); toast('🧾 카운터 POS — 주문·민원 ' + posQueue().length + '건 확인!', 'gold', 1300); }
    else toast('🧾 카운터 POS — 대기 중인 주문·민원이 없어요!', '', 1100);
  }
}

function doPickup(order) {
  // v6.0 (#15553): 🍽️ 쟁반 멀티 서빙 — 최대 CARRY_MAX(4)개까지 동시에!
  if (!alba.carryTray) alba.carryTray = [];
  if (alba.carryTray.length >= CARRY_MAX) { toast('🍽️ 쟁반이 가득 찼어요! (' + alba.carryTray.length + '/' + CARRY_MAX + ')', 'bad', 1000); return; }
  if (alba.carryTray.indexOf(order) >= 0) return;
  order.status = 'carried';
  if (order.traySlot >= 0) { removeTrayDish(order.traySlot); order.traySlot = -1; }
  alba.carryTray.push(order);
  syncAlbaCarry();
  Sound.ui();
  spawnFloat('🍽️ 픽업! (' + alba.carryTray.length + '/' + CARRY_MAX + ')', [alba.x, 1.55, alba.z], '#9fe8ff', 0.75);
  try { updateCarryHud(); } catch (e) {}
}
function dropCarry() {
  if (!carryCount()) return;
  // v6.0: 쟁반에 여러 개면 '아직 배달 못 한 것' 중 가장 오래된 것 하나만 식어버림 (나머지는 유지)
  const order = alba.carryTray.shift();
  syncAlbaCarry();
  cancelOrder(order);
  toast('🤷 ' + order.seatId + '번 음식이 식어버렸어요... (' + carryCount() + '/' + CARRY_MAX + ' 남음)', 'bad', 1200);
}
function doDeliver(seat, order, by) {
  const item = order.item;
  const i = S.orders.indexOf(order);
  if (i >= 0) S.orders.splice(i, 1);
  order.status = 'done';
  if (!by) removeCarriedOrder(order);   // v6.0: 쟁반에서 이 아이템만 쏙 빼기 (다른 좌석 음식은 그대로!)
  if (by) order._carriedBy = by.defId;
  S.stats.served++;
  S.stats.foodRev = (S.stats.foodRev || 0) + (item.price || 0);   // v5.6: 식음료 판매액 (재료 원가 20% 계산 기준)
  S.combo++;
  S.maxCombo = Math.max(S.maxCombo, S.combo);
  const bonus = S.combo >= 2 ? Math.min(1500, (S.combo - 1) * 300) : 0;
  const tipMul = order.tipMul === undefined ? 1 : order.tipMul;
  const baseTip = Math.round(item.tip * tipMul);
  const cookBonus = order.bonusTip || 0;
  S.stats.tips += baseTip + cookBonus;
  S.stats.cookBonus = (S.stats.cookBonus || 0) + cookBonus;
  if (order.cookGrade && order.cookGrade.perfect) S.stats.perfectCooks = (S.stats.perfectCooks || 0) + 1;
  S.stats.comboBonus += bonus;
  const gain = baseTip + cookBonus + bonus;
  S.tips += gain;
  seat.state = 'eating';
  seat.order = seatOldestOutstandingOrder(seat);   // v6.0.4: 남은 미완료 주문(빌런 손님 2번째 주문)이 있으면 대표로 유지
  seat.eatItem = item;
  seat.customer.eatT = S.cfg.eatTime;
  try { Sound.coin(); } catch (e) {}
  flash('gold', 0.55);
  spawnFloat('+₩' + gain.toLocaleString('en-US'), [seat.x, 1.95, seat.z], '#ffe14d', 1.1);
  if (by) toast('🤖 ' + by.tag + '가 ' + seat.id + '번석 ' + item.name + ' 서빙! +₩' + gain, 'good', 1100);
  else if (order.cookGrade && order.cookGrade.perfect) toast('⭐ ' + order.cookGrade.label + ' ' + item.name + ' 서빙 완료! +₩' + gain, 'gold', 1300);
  else if (order.cookGrade && order.cookGrade.tipMul !== undefined && order.cookGrade.tipMul < 0.7) toast('😅 ' + (order.cookGrade.label || '아쉬운') + ' ' + item.name + ' 서빙... +₩' + gain, '', 1200);
  else if (S.combo >= 2) toast('🔥 ' + S.combo + '콤보! 팁 보너스 +₩' + bonus, 'gold', 1100);
  else toast('😋 ' + item.name + ' 서빙 완료! +₩' + gain, 'good', 900);
  updatePosUi();
  updateComboHud(); updateMoneyHud();
}

function doClean(seat) {
  seat.state = 'empty';
  seat.dirtyGrp.visible = false;
  seat.dirtyT = 0;
  S.stats.cleaned++;
  Sound.clean();
  flash('green', 0.45);
  spawnFloat('✨ 깨끗!', [seat.x, 1.5, seat.z - 0.4], '#7dffc4', 0.95);
  trySeatPassedGuests();
}

/* =========================================================
   매 프레임 업데이트 (좌석 · 주방)
   ========================================================= */
function updateSeats(dt) {
  for (let i = 0; i < W.seats.length; i++) {
    const seat = W.seats[i];
    const c = seat.customer;
    if (seat.locked) { if (seat.monGlowMat && seat.monGlowMat.opacity > 0) seat.monGlowMat.opacity = 0; continue; }
    // v5.5: 확장 해금 직후 — 새 좌석 모니터에 시안 네온이 켜지는 연출
    if (seat._unlockFlashT > 0) {
      seat._unlockFlashT -= dt;
      const ff = Math.max(0, seat._unlockFlashT);
      if (!c) {
        seat.monGlowMat.color.setHex(0x35e7ff);
        seat.monGlowMat.opacity = Math.min(1, ff * 1.1) * (0.55 + 0.45 * Math.abs(Math.sin(S.tNow * 14)));
      }
    }
    if (c && c.villain) { updateVillainSeat(seat, c, dt); continue; }
    if (seat.state === 'entering' && c) {
      // 키오스크 결제 연출 잠깐 멈춤
      if (c.kioskT > 0) {
        c.kioskT -= dt;
        c.phase += dt * 3;
        c.group.position.set(c.x, Math.sin(c.phase) * 0.02, c.z);
        c.group.rotation.y = angleLerp(c.group.rotation.y, 0, dt * 8);
        c.refs.armL.rotation.x = lerp(c.refs.armL.rotation.x, -0.05, dt * 8);
        c.refs.armR.rotation.x = lerp(c.refs.armR.rotation.x, 0.05, dt * 8);
        if (c.kioskT <= 0) {
          if (c.path[0] && c.path[0].kiosk) c.path.shift();
          spawnFloat('💳 결제 완료! 입장~', [c.x, 1.58, c.z], '#7dffc4', 0.95);
        }
        continue;
      }
      const wp0 = c.path[0];
      if (wp0 && wp0.kiosk && !c.kioskDone) {
        if (dist2(c.x, c.z, wp0.x, wp0.z) < 0.34) {
          c.kioskT = 0.85; c.kioskDone = true;
          try { Sound.coin(); } catch (e) {}
          spawnFloat('💳 1시간 충전!', [c.x, 1.56, c.z], '#9fe8ff', 0.95);
          continue;
        }
      }
      const done = moveWalker(c, dt, c._enterSpeed || 2.1);
      animateWalker(c, dt, !done);
      if (done) {
        poseSeated(c, seat);
        seat.state = 'seated';
        c.stayT = rnd(S.cfg.stayMin, S.cfg.stayMax);
        c.stayMax = c.stayT;
        c.ordersLeft = rndInt(1, 2);
        c.willOrder = true;
        c.orderWait = S.cfg.orderWaitBefore();
        c.phase = 0;
        // 22:00 방송 전에 들어와 앉은 손님인데 이미 야간이면 즉시 검사 대상
        if (S.night && c.preNight && !c.check) assignSeatCheck(seat);
        // v6.0.4: 문으로 걸어 들어온 빌런 침입자 — 앉자마자 빌런짓 시작!
        if (c._pendingVillain) startPendingVillain(seat);
      }
      continue;
    }
    if (!c) {
      if (seat.monGlowMat.opacity > 0) seat.monGlowMat.opacity = Math.max(0, seat.monGlowMat.opacity - dt * 3);
      // v6.0 (#15651): 💨 더러운 빈자리는 일정 시간 뒤 자동 정리 — 손님 회전·유입 병목 방지!
      if (seat.state === 'dirty') {
        if (seat.dirtyT === undefined || seat.dirtyT <= 0) seat.dirtyT = (S.cfg && S.cfg.dirtyAuto) ? S.cfg.dirtyAuto : 18;
        seat.dirtyT -= dt;
        if (seat.dirtyT <= 0) {
          doClean(seat);
          S.stats.autoCleaned = (S.stats.autoCleaned || 0) + 1;
          spawnFloat('🧹 빈자리 자동 정리!', [seat.x, 1.5, seat.z - 0.4], '#7dffc4', 0.95);
          toast('🧹 ' + seat.id + '번 빈자리 자동 정리 — 다음 손님 맞을 준비 완료!', '', 1100);
        }
      }
      continue;
    }
    const refs = c.refs;
    c.bobT += dt;
    // v5: 민원 타이머 (자리에 앉아 게임 중인 손님이 가끔 민원을 접수)
    if ((seat.state === 'seated' || seat.state === 'waiting' || seat.state === 'ordering' || seat.state === 'eating') && !c.angry && !c.villain) {
      c.complainTimer -= dt;
      if (c.complainTimer <= 0) {
        c.complainTimer = S.cfg.complainEvery();
        // v6.0.4: 손님당 민원 상한(일반 1 · 빌런 2) + 방문당 총량 — 상한이면 새 민원 없음
        if (canAddComplaintForSeat(seat) && (S.complaints.length < 3 || isVillainGuest(c))) {
          if ((c.check && !c.check.done)) { /* 야간 신분증 검사 중엔 민원 보류 */ }
          else issueComplaint(seat);
        }
      }
    }
    if (c.angry) {
      setCharFace(c, 'angry');
      const a = c.angry;
      a.t -= dt;
      const slam = Math.abs(Math.sin(S.tNow * 21));
      refs.armR.rotation.x = -0.55 - slam * 1.55;
      refs.armL.rotation.x = -0.55 - Math.abs(Math.cos(S.tNow * 21)) * 0.6;
      c.group.position.x = seat.x + Math.sin(S.tNow * 44) * 0.02;
      c.group.position.y = SEAT_Y;
      seat.monGlowMat.color.setHex(0xff3040);
      seat.monGlowMat.opacity = 0.3 + Math.abs(Math.sin(S.tNow * 17)) * 0.45;
      if (c.check && !c.check.done) { c.check.t -= dt; if (c.check.t <= 0) failSeatCheck(seat); }
      if (a.t <= 0) { angryFail(seat); continue; }
      continue;
    }
    seat.monGlowMat.opacity = Math.max(0, seat.monGlowMat.opacity - dt * 3);
    // 체류 시간 (현실 1분 = 게임 1시간)
    c.stayT = Math.max(0, c.stayT - dt);
    if (c.check && !c.check.done) {
      c.check.t -= dt;
      if (c.check.t <= 0) failSeatCheck(seat);
    }
    // PC 이용 수익 적립 (좌석 이용료 게임 1시간당 1,500원 = 현실 60초당 1,500원)
    S.stats.pcRev += dt * (S.cfg.pcRatePerHour / S.cfg.secPerGameHour);
    S.stats.seatSec = (S.stats.seatSec || 0) + dt;
    if (seat.state === 'seated') {
      c.orderWait -= dt;
      // v5: 타이핑 애니메이션 (양손이 키보드를 톡톡 + 고개 살짝 끄덕)
      refs.armL.rotation.x = -0.58 + Math.sin(c.bobT * 13) * 0.055;
      refs.armR.rotation.x = -0.58 + Math.sin(c.bobT * 13 + 1.7) * 0.06;
      refs.armL.rotation.z = 0.08 + Math.sin(c.bobT * 6.5) * 0.03;
      refs.armR.rotation.z = -0.08 - Math.sin(c.bobT * 6.5 + 0.8) * 0.03;
      if (refs.headGrp) refs.headGrp.rotation.x = 0.05 + Math.sin(c.bobT * 2.6) * 0.035;
      c.group.position.y = SEAT_Y + Math.sin(c.bobT * 2.2) * 0.012;
      if (c.willOrder && c.orderWait <= 0) startOrder(seat);
      else if (c.stayT <= 0) {
        spawnFloat('🚪 이용시간 종료~', [seat.x, 1.72, seat.z + 0.2], '#cfd8ff', 0.9);
        startLeaving(seat, 'done');
        trySeatPassedGuests();
      }
    } else if (seat.state === 'ordering' || seat.state === 'waiting') {
      const o = seat.order;
      // v5: 기다리며 초조한 타이핑 (좌우 번갈아 톡톡)
      refs.armL.rotation.x = -0.58 + Math.sin(c.bobT * 10) * 0.05;
      refs.armR.rotation.x = -0.58 + Math.sin(c.bobT * 10 + 1.5) * 0.055;
      refs.armL.rotation.z = 0.08; refs.armR.rotation.z = -0.08;
      if (refs.headGrp) refs.headGrp.rotation.x = 0.04 + Math.sin(c.bobT * 3.1) * 0.03;
      c.group.position.y = SEAT_Y + Math.sin(c.bobT * 2.2) * 0.012;
      if (o && o.status !== 'dead') {
        o.patience -= dt;
        if (o.patience <= 0) { orderLost(seat, 'timeout'); }
      }
    } else if (seat.state === 'eating') {
      c.eatT -= dt;
      if (c._eatFxT === undefined) c._eatFxT = 0;
      c._eatFxT -= dt;
      if (c._eatFxT <= 0) {
        c._eatFxT = rnd(0.16, 0.28);
        emitSteamPuff(seat.x, 1.03, seat.z - 0.35, false);
        emitFoodBits(seat.x + 0.02, 1.0, seat.z - 0.35, (seat.eatItem && seat.eatItem.id) || 'shin');
      }
      const eat = Math.sin(S.tNow * 13);
      refs.armR.rotation.x = -0.55 - (0.6 + eat * 0.35);
      refs.armL.rotation.x = -0.62;
      c.group.position.y = SEAT_Y + Math.abs(Math.sin(S.tNow * 13)) * 0.02;
      if (c.eatT <= 0) {
        c.eatT = 0;
        const pendingO = seatOldestOutstandingOrder(seat);   // v6.0.4: 빌런 손님의 남은 미완료 주문
        if (pendingO) {
          seat.order = pendingO; seat.state = 'waiting'; seat.eatItem = null;
          spawnFloat('🍜 다음 주문 기다리는 중~', [seat.x, 1.76, seat.z], '#9fe8ff', 1.0);
        } else if (c.stayT > 6 && c.ordersLeft > 0 && canAddOrderForSeat(seat)) {
          // 먹고 나서도 계속 게임하다가 추가 주문!
          c.ordersLeft--;
          c.willOrder = true;
          c.orderWait = S.cfg.orderWaitAfter();
          seat.state = 'seated';
          seat.eatItem = null;
          spawnFloat(pick(['🍜 하나 더!', '🥤 목마르다', '🍝 또 시킬래', '🎮 한 판 더!']), [seat.x, 1.76, seat.z], '#9fe8ff', 1.0);
          try { Sound.ui(); } catch (e) {}
        } else {
          spawnFloat('🚪 나간다~', [seat.x, 1.7, seat.z + 0.2], '#cfd8ff', 0.9);
          startLeaving(seat, 'done');
          trySeatPassedGuests();
        }
      }
    }
  }
}

function updateBurners(dt) {
  for (let bi = 0; bi < W.burners.length; bi++) {
    const b = W.burners[bi];
    const on = !!b.cooking;
    if (on) {
      const o = b.cooking;
      const isDrink = o.item && o.item.cat === 'drink';
      b.glowMat.opacity = isDrink ? 0.0 : (0.5 + Math.sin(S.tNow * 9 + bi) * 0.22);
      b.pot.rotation.z = isDrink ? 0 : Math.sin(S.tNow * 6 + bi) * 0.04;
      b.pot.position.y = 0.995 + (isDrink ? 0 : Math.abs(Math.sin(S.tNow * 7 + bi)) * 0.014);
      b.steam.material.opacity = lerp(b.steam.material.opacity, isDrink ? 0 : 0.72, clamp(dt * 7, 0, 1));
    } else {
      b.glowMat.opacity = Math.max(0, b.glowMat.opacity - dt * 4);
      b.pot.rotation.z = lerp(b.pot.rotation.z, 0, dt * 8);
      if (b.ringMat.color.getHex() !== 0x4a2410) b.ringMat.color.setHex(0x4a2410);
      b.steam.material.opacity = lerp(b.steam.material.opacity, b.demoSteam ? 0.72 : 0, clamp(dt * 7, 0, 1));
    }
    if (b.steam.material.opacity > 0.02) {
      for (let k = 0; k < b.steamCount; k++) {
        const v = b.steamVel[k];
        v.p += dt * (0.42 + (k % 5) * 0.05);
        if (v.p >= 1) { v.p = 0; b.steamPos[k * 3] = rnd(-0.13, 0.13); b.steamPos[k * 3 + 2] = rnd(-0.13, 0.13); }
        b.steamPos[k * 3 + 1] = v.p * 1.05;
        b.steamPos[k * 3] += Math.sin(S.tNow * 3 + k) * dt * 0.03 + v.x * dt;
        b.steamPos[k * 3 + 2] += v.z * dt;
      }
      b.steam.geometry.attributes.position.needsUpdate = true;
    }
    if (on) {
      b._sndT = (b._sndT === undefined ? 0 : b._sndT) - dt;
      if (b._sndT <= 0) { b._sndT = rnd(0.28, 0.5); Sound.cookBlip(); }
      b._puffT = (b._puffT === undefined ? 0 : b._puffT) - dt;
      if (b._puffT <= 0) {
        b._puffT = rnd(0.1, 0.2);
        emitSteamPuff(b.x, 1.2, b.z, true);
        if (b.cooking && b.cooking.progress > 0.12) emitBoilBubble(b.x, 1.16, b.z);
      }
    }
  }
}
function finishCook(b, o, grade) {
  if (b) {
    b.cooking = null;
    b.ringMat.color.setHex(0x4a2410);
    b.glowMat.opacity = 0;
    b.steam.material.opacity = 0;
    b.pot.rotation.z = 0;
  }
  let slot = freeTraySlot();
  if (slot < 0) slot = 0;
  o.status = 'ready'; o.traySlot = slot; o.progress = 1;
  o.cookGrade = grade || null;
  o.bonusTip = grade ? (grade.bonus || 0) : 0;
  o.tipMul = grade ? (grade.tipMul || 1) : 1;
  removeTrayDish(slot);
  const mesh = makeDishMesh(o.item);
  const tp = L.traySlots[slot];
  mesh.position.set(tp.x, 1.002, tp.z);
  mesh.rotation.y = rnd(-0.5, 0.5);
  scene.add(mesh);
  W.trayDish[slot] = mesh;
  try { Sound.ready(); } catch (e) {}
  spawnFloat(o.item.icon + ' 완성!', [tp.x, 1.36, tp.z], '#7dffc4', 1.0);
  if (grade && grade.perfect) {
    toast('⭐ ' + (grade.label || '완벽!') + ' 서빙하면 +₩' + (grade.bonus || 0) + ' 팁!', 'gold', 1500);
    emitSparkBurst(tp.x, 1.28, tp.z, 20);
  } else if (grade && grade.key === 'ok') {
    toast('🍽️ ' + o.item.name + ' 완성! 접시에 올렸어요', 'good', 1100);
  } else if (grade) {
    toast('😅 ' + o.item.name + ' 완성... ' + (grade.sub || ''), '', 1300);
  } else {
    toast('🍽️ ' + o.item.name + ' 완성!', 'good', 1000);
  }
}

/* =========================================================
   🍜 조리 미니게임 모달 (라면 · 짜파게티 · 치킨마요)
   - 재료 톡톡 → 물 붓기(꾹/탭) → 불 끄기 타이밍(꼬들면 황금 존)
   - 치킨마요: 밥 → 치킨 → 마요+데리야끼 3탭
   - 모달이 열린 동안 월드 시간은 완전히 일시정지
   ========================================================= */
const cookModalEl = $('cook-modal');
/* =========================================================
   🍜 v4 조리 미니게임 (카테고리별 리얼 조리)
   - 국물라면: 물 붓기 → 면→스프→토핑 → 불 끄기!(꼬들면 존)
   - 볶음라면: 물+면 끓이기 → 물 버리기(10~25% 남기기) → 액상스프 → 볶기 톡톡 x4
   - 음료: 얼음 톡톡(핫식스는 칙! 캔 따기) → 음료 따르기(75~92%, 퍼펙트 78~90%)
   - 치킨마요: 밥→지단→치킨→마요+데리야끼 / 소떡소떡: 떡→소시지→앞뒤 굽기→양념 소스
   - 모달이 열린 동안 월드 시간·주문 인내심은 완전히 일시정지
   ========================================================= */
const HOLD_RATE = { water: 55, drain: 34, pour: 52, sauce: 46 };  // v5.3: 음료 따르기 24→52 %/s (×2.17 더 빠르게!)
// v6.0: ⚡ 부스터 발동 중엔 조리 속도 1.3배 UP!
function holdRate(kind) { const b = HOLD_RATE[kind] || 0; return b * ((typeof S !== 'undefined' && S && S.boostT > 0) ? 1.3 : 1); }
const POUR_BAND = { lo: 72, hi: 94, perfectLo: 77, perfectHi: 91 };   // v5.3: 75~92 / 78~90 → 72~94 / 77~91 (여유 +5%p)
const Cook = {
  active: false, order: null, item: null, cat: 'soup', phase: 'idle',
  added: {}, stage: 0, hold: false, holdT0: 0, holdBase: 0, holdSndT: 0,
  water: 0, waterOver: false, waterGood: false,
  boil: 0, boilT0: 0, boilDur: 2.4, zoneLo: 0.66, zoneHi: 0.86, boilGrade: null,
  boilSndT: 0, puffT: 0,
  drainOver: false, stirCount: 0, iceCount: 0, canOpened: false, cup: 0, cupOver: false,
  result: null, resultT: 0, resultT0: 0, resultDur: 1050, closing: false,
  wait: null, pourSndT: 0
};
const COOK_STEPS = {
  soup: ['① 물 붓기', '② 면→스프→토핑', '③ 불 끄기!'],
  stir: ['① 물+면 끓이기', '② 물 버리기', '③ 스프+볶기'],
  drinkIce: ['① 얼음 톡톡', '② 음료 따르기'],
  drinkCan: ['① 칙! 캔 따기', '② 음료 따르기'],
  chicken: ['① 밥', '② 지단', '③ 치킨', '④ 마요+데리야끼'],
  sotteok: ['① 떡→소시지', '② 앞뒤 굽기', '③ 양념 붓질'],
  cook: ['① 재료 넣기', '② 타이밍', '③ 마무리']   // v6.0: 볶기/튀기기/찜
};
function cookSteps() {
  const it = Cook.item; if (!it) return COOK_STEPS.soup;
  if (it.cat === 'soup') return COOK_STEPS.soup;
  if (it.cat === 'stir') return COOK_STEPS.stir;
  if (it.cat === 'drink') return it.can ? COOK_STEPS.drinkCan : COOK_STEPS.drinkIce;
  if (it.cat === 'cook') return ['① ' + (it.prepLabel || '재료 넣기'), '② ' + (it.zoneName || '타이밍'), '③ ' + (it.finishLabel || '마무리')];
  if (it.mini === 'chicken') return COOK_STEPS.chicken;
  return COOK_STEPS.sotteok;
}
function cookStepIndex() {
  const it = Cook.item; if (!it) return 0;
  const ph = Cook.phase;
  if (it.cat === 'soup') return ph === 'water' ? 0 : ph === 'ingredients' ? 1 : ph === 'boil' ? 2 : 3;
  if (it.cat === 'stir') {
    if (ph === 'drain') return 1;
    if (ph === 'sauce' || ph === 'stir') return 2;
    if (ph === 'result') return 3;
    return 0;
  }
  if (it.cat === 'drink') return (ph === 'prep' || ph === 'can') ? 0 : ph === 'pour' ? 1 : 2;
  if (it.cat === 'cook') return ph === 'prep' ? 0 : ph === 'boil' ? 1 : ph === 'finish' ? 2 : 3;
  if (it.mini === 'chicken') return ph === 'stack' ? Math.min(3, Cook.stage) : 4;
  if (ph === 'stack') return 0;
  if (ph === 'grill') return 1;
  if (ph === 'sauce') return 2;
  return 3;
}
function getWaterBand() { return Cook.cat === 'stir' ? { lo: 55, hi: 78, over: 84 } : { lo: 60, hi: 82, over: 84 }; }
function cookPotPos() {
  const order = Cook.order;
  if (order && order.burner >= 0 && W.burners[order.burner]) return [W.burners[order.burner].x, 1.16, W.burners[order.burner].z];
  return [1.1, 1.16, 4.22];
}
function renderCookSteps() {
  const labels = cookSteps();
  const cur = cookStepIndex();
  let html = '';
  for (let i = 0; i < labels.length; i++) {
    const cls = i < cur ? 'done' : (i === cur ? 'on' : '');
    html += '<span class="cs-chip ' + cls + '">' + (i < cur ? '✓ ' : '') + labels[i] + '</span>';
  }
  $('cook-steps').innerHTML = html;
}
function cookBtn(act, label, cls) {
  return '<button type="button" class="cook-btn ' + (cls || '') + '" data-act="' + act + '">' + label + '</button>';
}
function nudgeCook(msg) {
  try {
    const w = cookModalEl.querySelector('.cook-wrap');
    if (w) { w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake'); }
    if (msg) $('cook-hint').textContent = msg;
  } catch (e) {}
}
function popPot() {
  try {
    const p = $('pot');
    if (!p) return;
    p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop');
  } catch (e) {}
}
function setPotTarget(show, lo, hi, label) {
  const t = $('pot-target');
  if (!t) return;
  t.classList.toggle('hidden', !show);
  if (show) {
    t.style.bottom = lo + '%';
    t.style.height = Math.max(2, hi - lo) + '%';
    t.setAttribute('data-label', label || '적정 수위');
  }
}
function setCupTarget(show, lo, hi, label) {
  const t = $('cup-target');
  if (!t) return;
  t.classList.toggle('hidden', !show);
  if (show) {
    t.style.bottom = (7 + lo * 0.84) + '%';
    t.style.height = ((hi - lo) * 0.84) + '%';
    if (label) t.setAttribute('data-label', label);
  }
}
function showTiming(gold, left, right) {
  const timing = $('cook-timing');
  timing.classList.remove('hidden');
  const zone = $('timing-zone');
  if (zone) { zone.style.left = (Cook.zoneLo * 100) + '%'; zone.style.width = ((Cook.zoneHi - Cook.zoneLo) * 100) + '%'; }
  const g = $('timing-g'); if (g) g.textContent = gold;
  const l = $('timing-l'); if (l) l.textContent = left;
  const r = $('timing-r'); if (r) r.textContent = right;
}
function updateCupIce() {
  const el = $('cup-ice');
  if (!el) return;
  let html = '';
  for (let i = 0; i < Cook.iceCount; i++) html += '<i></i>';
  el.innerHTML = html;
}
function bindHoldBtn() {
  const b = $('btn-hold');
  if (!b) return;
  b.addEventListener('pointerdown', function (e) {
    if (e && e.preventDefault) e.preventDefault();
    beginHold();
    try { if (b.setPointerCapture) b.setPointerCapture(e.pointerId); } catch (err) {}
  });
  b.addEventListener('pointerup', function (e) { if (e && e.preventDefault) e.preventDefault(); endHold(false); });
  b.addEventListener('pointercancel', function () { endHold(false); });
  b.addEventListener('pointerleave', function () { if (Cook.hold) endHold(false); });
  b.addEventListener('touchstart', function (e) { if (e && e.preventDefault) e.preventDefault(); beginHold(); }, { passive: false });
  b.addEventListener('touchend', function (e) { if (e && e.preventDefault) e.preventDefault(); endHold(false); }, { passive: false });
  b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
}
function setCookPhase(phase) {
  Cook.phase = phase;
  Cook.hold = false; Cook.wait = null;
  if (phase === 'water') { Cook.water = 0; Cook.waterOver = false; Cook.holdSndT = 0; Cook.holdBase = 0; }
  if (phase === 'boil') {
    if (Cook.cat === 'stir') { Cook.boilDur = 1.7; Cook.zoneLo = 0.64; Cook.zoneHi = 0.86; }
    else if (Cook.cat === 'cook') { Cook.boilDur = (Cook.item && Cook.item.mini === 'mandoo') ? 2.6 : 2.2; Cook.zoneLo = 0.62; Cook.zoneHi = 0.86; }
    else { Cook.boilDur = 2.4; Cook.zoneLo = 0.66; Cook.zoneHi = 0.86; }
    if (typeof S !== 'undefined' && S && S.boostT > 0) Cook.boilDur = Cook.boilDur / 1.25;   // v6.0: ⚡ 부스터 조리 속도 UP
    Cook.boil = 0; Cook.boilT0 = performance.now(); Cook.boilSndT = 0; Cook.puffT = 0;
  }
  if (phase === 'grill') { Cook.boilDur = 2.0; Cook.zoneLo = 0.58; Cook.zoneHi = 0.86; Cook.boil = 0; Cook.boilT0 = performance.now(); Cook.boilSndT = 0; Cook.puffT = 0; }
  if (phase === 'pour') { Cook.cup = 0; Cook.cupOver = false; Cook.holdSndT = 0; Cook.holdBase = 0; }
  if (phase === 'sauce' && Cook.cat === 'side') { Cook.water = 0; Cook.holdSndT = 0; Cook.holdBase = 0; }
  if (phase === 'drain' || phase === 'sauce') { Cook.holdSndT = 0; Cook.holdBase = Cook.water; }
  if (phase === 'stir') { Cook.stirCount = 0; }
  renderCookPhase();
}
function renderCookPhase() {
  renderCookSteps();
  const a = $('cook-actions');
  const hint = $('cook-hint');
  const timing = $('cook-timing');
  const pot = $('pot');
  const cup = $('cup');
  const item = Cook.item;
  const cat = Cook.cat, ph = Cook.phase;
  timing.classList.add('hidden');
  const isDrink = cat === 'drink';
  if (pot) pot.classList.toggle('hidden', isDrink);
  if (cup) cup.classList.toggle('hidden', !isDrink);
  if (!isDrink) setPotTarget(false); else setCupTarget(false);
  a.innerHTML = '';
  if (cat === 'soup') {
    if (ph === 'water') {
      const b = getWaterBand();
      setPotTarget(true, b.lo, b.hi, '적정 ' + b.lo + '~' + b.hi + '%');
      a.innerHTML = '<button type="button" class="cook-btn pour" id="btn-hold" data-act="pour">💧 꾹 눌러서 물 붓기</button>';
      hint.textContent = '냄비에 물을 적정선(' + b.lo + '~' + b.hi + '%)까지 붓자! 꾹 누르고 손을 떼!';
      bindHoldBtn();
    } else if (ph === 'ingredients') {
      const defs = [['noodle', '🍜 면'], ['soup', '🧂 스프'], ['top', (item.topIcon || '🥬') + ' ' + item.topping]];
      let html = '';
      for (let i = 0; i < 3; i++) {
        const done = Cook.stage > i, cur = Cook.stage === i;
        html += cookBtn(defs[i][0], (done ? '✅ ' : '') + defs[i][1], done ? 'done' : (cur ? 'go' : 'locked'));
      }
      a.innerHTML = html;
      hint.textContent = Cook.stage === 0 ? '끓는 물에 면을 먼저! → 스프 → ' + item.topping : Cook.stage === 1 ? '면 넣었어! 이제 스프를 넣어!' : '마지막으로 ' + item.topIcon + ' ' + item.topping + ' 토핑!';
    } else if (ph === 'boil') {
      showTiming('꼬들면 존', '설익음', '퍼짐');
      a.innerHTML = cookBtn('fireoff', '🔥 불 끄기!', 'fire');
      hint.textContent = '초록색 꼬들면 존에서 불 끄기! (+₩800)';
    }
  } else if (cat === 'stir') {
    if (ph === 'water') {
      const b = getWaterBand();
      setPotTarget(true, b.lo, b.hi, '적정 ' + b.lo + '~' + b.hi + '%');
      a.innerHTML = '<button type="button" class="cook-btn pour" id="btn-hold" data-act="pour">💧 꾹 눌러서 물 붓기</button>';
      hint.textContent = '볶음면은 물이 적게! 적정선(' + b.lo + '~' + b.hi + '%)까지 부어!';
      bindHoldBtn();
    } else if (ph === 'noodle') {
      a.innerHTML = cookBtn('noodle', '🍝 면 넣기', 'go');
      hint.textContent = '끓는 물에 면을 넣고 짧게 끓이자!';
    } else if (ph === 'boil') {
      showTiming('꼬들면 존', '설익음', '퍼짐');
      a.innerHTML = cookBtn('fireoff', '🔥 불 끄기!', 'fire');
      hint.textContent = '짧은 게이지! 꼬들면 존에서 불 끄기!';
    } else if (ph === 'drain') {
      setPotTarget(true, 10, 25, '10~25% 남기기');
      a.innerHTML = '<button type="button" class="cook-btn drain" id="btn-hold" data-act="drain">💧 물 쪼르르~ (꾹!)</button>';
      hint.textContent = Cook.hold ? '쪼르르~ 물이 빠지는 중! 25% 이하에서 손을 떼!' : '냄비를 기울여 물 버리기! 남은 물 10~25%가 베스트!';
      bindHoldBtn();
    } else if (ph === 'sauce') {
      setPotTarget(true, 10, 25, '남은 물 10~25%');
      a.innerHTML = cookBtn('sauce', '🥫 ' + (item.topping || '액상스프') + ' 넣기', 'go');
      hint.textContent = '액상스프를 넣을 타이밍!';
    } else if (ph === 'stir') {
      a.innerHTML = '<button type="button" class="cook-btn stir" data-act="stir">🥄 볶기 톡톡! (' + Cook.stirCount + '/4)</button>';
      hint.textContent = '톡톡톡! 4번 볶아서 마무리! (' + Cook.stirCount + '/4)';
    }
  } else if (cat === 'drink') {
    if (ph === 'prep') {
      if (Cook.iceCount === 0) {
        a.innerHTML = '<button type="button" class="cook-btn ice" data-act="ice">🧊 얼음 톡톡! (1/2)</button>';
        hint.textContent = '컵에 얼음을 톡톡 넣자! (1~2개)';
      } else {
        a.innerHTML = '<button type="button" class="cook-btn ice" data-act="ice">🧊 하나 더!</button>' + cookBtn('topour', '🥤 따르기 →', 'go');
        hint.textContent = '얼음 1개 완료! 하나 더 넣거나 바로 따르자!';
      }
    } else if (ph === 'can') {
      a.innerHTML = '<button type="button" class="cook-btn can" data-act="can">🥫 칙! 캔 따기</button>';
      hint.textContent = '핫식스 캔을 칙! 하고 따자!';
    } else if (ph === 'pour') {
      setCupTarget(true, POUR_BAND.lo, POUR_BAND.hi, '적정선 ' + POUR_BAND.lo + '~' + POUR_BAND.hi + '%');
      a.innerHTML = '<button type="button" class="cook-btn pour" id="btn-hold" data-act="pour">🥤 꾹 눌러서 음료 따르기</button>';
      hint.textContent = '적정선(' + POUR_BAND.lo + '~' + POUR_BAND.hi + '%)까지 꾹 눌러 붓고 손을 떼! ' + POUR_BAND.perfectLo + '~' + POUR_BAND.perfectHi + '%면 퍼펙트 +₩500!';
      bindHoldBtn();
    }
  } else if (cat === 'side' && item.mini === 'chicken') {
    const defs = [['rice', '🍚 밥'], ['egg', '🥚 지단/계란'], ['chicken', '🍗 치킨'], ['sauce', '🥫 마요+데리야끼']];
    let html = '';
    for (let i = 0; i < 4; i++) {
      const done = Cook.stage > i, cur = Cook.stage === i;
      html += cookBtn(defs[i][0], (done ? '✅ ' : '') + defs[i][1], done ? 'done' : (cur ? 'go' : 'locked'));
    }
    a.innerHTML = html;
    hint.textContent = ['① 밥을 깔자!', '② 지단/계란을 올려!', '③ 치킨을 듬뿍!', '④ 마요+데리야끼 마무리!'][Math.min(3, Cook.stage)];
  } else if (cat === 'side' && item.mini === 'sotteok') {
    if (ph === 'stack') {
      const defs = [['tteok', '🍡 떡'], ['sausage', '🌭 소시지']];
      let html = '';
      for (let i = 0; i < 2; i++) {
        const done = Cook.stage > i, cur = Cook.stage === i;
        html += cookBtn(defs[i][0], (done ? '✅ ' : '') + defs[i][1], done ? 'done' : (cur ? 'go' : 'locked'));
      }
      a.innerHTML = html;
      hint.textContent = Cook.stage === 0 ? '꼬치에 떡을 먼저 끼워!' : '이제 소시지를 끼워!';
    } else if (ph === 'grill') {
      showTiming('노릇노릇 존', '덜 구움', '탐');
      a.innerHTML = cookBtn('fireoff', '🔥 앞뒤로 굽기 → 불 끄기!', 'fire');
      hint.textContent = '초록색 노릇노릇 존에서 불 끄기! (+₩500)';
    } else if (ph === 'sauce') {
      setPotTarget(true, 65, 88, '소스 65~88%');
      a.innerHTML = '<button type="button" class="cook-btn saucebtn" id="btn-hold" data-act="sauce">🌶️ 양념 소스 붓질 (꾹!)</button>';
      hint.textContent = '양념 소스를 골고루! 적정선(65~88%)에서 손을 떼!';
      bindHoldBtn();
    }
  } else if (cat === 'cook') {
    // v6.0: 🍳 볶기(계란 볶음밥) · 튀기기(냉동치킨) · 찜(냉동 만두) 미니게임!
    if (ph === 'prep') {
      a.innerHTML = cookBtn('prep', item.prepLabel || '재료 넣기!', 'go');
      hint.textContent = '① ' + item.name + ' — [' + (item.prepLabel || '재료 넣기') + ']를 눌러 시작!';
    } else if (ph === 'boil') {
      showTiming(item.zoneName || '타이밍 존', item.zLeft || '설익음', item.zRight || '탐');
      a.innerHTML = cookBtn('fireoff', item.fryLabel || '🔥 조리 완료!', 'fire');
      hint.textContent = '초록색 ' + (item.zoneName || '타이밍 존') + '에서 [' + (item.fryLabel || '🔥 조리 완료!') + ']! (+₩500)';
    } else if (ph === 'finish') {
      a.innerHTML = cookBtn('finish', item.finishLabel || '마무리!', 'go');
      hint.textContent = '거의 다 됐다! [' + (item.finishLabel || '마무리') + ']를 눌러 완성!';
    }
  } else if (ph === 'result') {
    a.innerHTML = '';
  }
  updatePotVisual();
}
function updatePotVisual() {
  const w = $('pot-water');
  if (w) w.style.height = clamp(Cook.water, 0, 100).toFixed(0) + '%';
  const stuff = $('pot-stuff');
  const item = Cook.item;
  const cat = Cook.cat;
  if (stuff && item) {
    let t = '';
    if (cat === 'soup') {
      if (Cook.stage > 0) t += '🍜';
      if (Cook.stage > 1) t += ' 🧂';
      if (Cook.stage > 2) t += ' ' + (item.topIcon || '🥬');
      if (!t) t = Cook.water > 0 ? '💧' : '🥢';
    } else if (cat === 'stir') {
      if (Cook.stage >= 1) t += '🍝';
      if (Cook.stage >= 2) t += ' ' + (item.topIcon || '🥫');
      if (!t) t = Cook.water > 0 ? '💧' : '🥢';
    } else if (cat === 'cook') {
      const arr = item.stuff || ['🥢', '🍳'];
      const stg = (Cook.phase === 'prep') ? 0 : (Cook.phase === 'boil') ? 1 : (Cook.phase === 'finish') ? 2 : 3;
      t = arr[Math.min(arr.length - 1, stg)];
    } else if (cat === 'side' && item.mini === 'chicken') {
      const arr = ['🥣', '🍚', '🍚 🥚', '🍚 🥚 🍗', '🍚 🥚 🍗 🥫'];
      t = arr[Math.min(4, Cook.stage)];
    } else if (cat === 'side') {
      const arr = ['🥢', '🍡', '🍡 🌭'];
      t = arr[Math.min(2, Cook.stage)];
      if (Cook.phase === 'sauce' || Cook.phase === 'result') t = '🍡 🌭 🌶️';
    }
    stuff.textContent = t;
  }
  const pot = $('pot');
  if (pot) {
    const ph = Cook.phase;
    const isSauce = (cat === 'stir' && (ph === 'sauce' || ph === 'stir')) || (cat === 'side' && item && item.mini === 'sotteok' && ph === 'sauce');
    let boiling = false;
    if (cat === 'soup') boiling = (ph === 'ingredients' || ph === 'boil');
    else if (cat === 'stir') boiling = (ph === 'noodle' || ph === 'boil' || ph === 'stir');
    else if (cat === 'cook') boiling = (ph === 'boil' || ph === 'finish');
    else if (cat === 'side' && item && item.mini === 'sotteok') boiling = (ph === 'grill');
    pot.classList.toggle('has-water', Cook.water > 0);
    pot.classList.toggle('water-over', !!Cook.waterOver);
    pot.classList.toggle('tilting', ph === 'drain');
    pot.classList.toggle('draining', ph === 'drain' && Cook.hold);
    pot.classList.toggle('sauce', !!isSauce);
    pot.classList.toggle('boiling', boiling && !(ph === 'drain'));
  }
  const cup = $('cup');
  if (cup) {
    cup.classList.toggle('overflow', !!Cook.cupOver);
    const liq = $('cup-liquid');
    if (liq) {
      liq.style.height = clamp(Cook.cup * 0.84, 0, 84).toFixed(1) + '%';
      liq.style.setProperty('--liq', (item && item.liquid) ? item.liquid : '#5a2410');
    }
    const pct = $('cup-pct');
    if (pct) pct.textContent = Math.round(clamp(Cook.cup, 0, 100)) + '%';
  }
  updateTimingVisual();
}
function updateTimingVisual() {
  const fill = $('timing-fill');
  const needle = $('timing-needle');
  const pct = clamp(Cook.boil, 0, 1) * 100;
  if (fill) fill.style.width = pct.toFixed(1) + '%';
  if (needle) needle.style.left = pct.toFixed(1) + '%';
}
function openCookModal(order) {
  if (!order || S.mode !== 'playing') return;
  try { closePosDrawer(); } catch (e) {}
  const item = order.item;
  Cook.active = true;
  Cook.order = order;
  Cook.item = item;
  Cook.cat = item.cat;
  Cook.phase = 'idle';
  Cook.added = {}; Cook.stage = 0;
  Cook.hold = false; Cook.wait = null;
  Cook.water = 0; Cook.waterOver = false; Cook.waterGood = false;
  Cook.boil = 0; Cook.boilT0 = 0; Cook.boilGrade = null;
  Cook.drainOver = false; Cook.stirCount = 0; Cook.iceCount = 0; Cook.canOpened = false;
  Cook.cup = 0; Cook.cupOver = false;
  Cook.result = null; Cook.resultT = 0; Cook.closing = false; Cook.puffT = 0;
  S.modal = 'cook';
  try { toastRoot.innerHTML = ''; } catch (e) {}
  $('cook-icon').textContent = item.icon;
  $('cook-name').textContent = item.name;
  $('cook-seat').textContent = order.seatId + '번';
  $('cook-stars').textContent = '';
  $('cook-result').classList.add('hidden');
  updateCupIce();
  cookModalEl.classList.remove('hidden');
  let first = 'water';
  if (item.cat === 'drink') first = item.can ? 'can' : 'prep';
  else if (item.cat === 'side') first = 'stack';
  else if (item.cat === 'cook') first = 'prep';   // v6.0: 볶기/튀기기/찜
  setCookPhase(first);
  try { Sound.ui(); } catch (e) {}
}
function abortCook() {
  Cook.active = false; Cook.order = null; Cook.phase = 'idle'; Cook.hold = false; Cook.wait = null; Cook.closing = true;
  try { cookModalEl.classList.add('hidden'); } catch (e) {}
  if (S.modal === 'cook') S.modal = null;
}
/* ---- 홀드(꾹 누르기) 조작: 물 붓기 · 물 버리기 · 음료 따르기 · 소스 붓질 ---- */
function beginHold() {
  if (!Cook.active || Cook.hold) return;
  const ph = Cook.phase;
  if (!(ph === 'water' || ph === 'drain' || ph === 'pour' || ph === 'sauce')) return;
  if (ph === 'sauce' && Cook.cat !== 'side') return;
  try { Sound.unlock(); } catch (e) {}
  Cook.hold = true; Cook.holdT0 = performance.now(); Cook.holdSndT = 0;
  Cook.holdBase = (ph === 'pour') ? Cook.cup : Cook.water;
  const btn = $('btn-hold'); if (btn) btn.classList.add('holding');
  const pot = $('pot'); if (pot && ph === 'drain') pot.classList.add('draining');
  if (ph === 'water') { Cook.waterOver = false; }
  if (ph === 'pour') { Cook.cupOver = false; }
  if (ph === 'drain') { try { Sound.drain(); } catch (e) {} }
  else { try { Sound.pour(); } catch (e) {} }
  if (ph === 'drain') renderCookHint('쪼르르~ 물이 빠지는 중! 25% 이하에서 손을 떼!');
  updatePotVisual();
}
function renderCookHint(txt) { const h = $('cook-hint'); if (h) h.textContent = txt; }
function endHold(auto) {
  if (!Cook.hold) return;
  Cook.hold = false;
  const btn = $('btn-hold'); if (btn) btn.classList.remove('holding');
  const pot = $('pot'); if (pot) pot.classList.remove('draining');
  const ph = Cook.phase;
  const held = Math.max(0, (performance.now() - Cook.holdT0) / 1000);
  if (ph === 'water') { Cook.water = clamp(Cook.holdBase + held * holdRate('water'), 0, 100); resolveWater(); }
  else if (ph === 'drain') { Cook.water = clamp(Cook.holdBase - held * holdRate('drain'), 0, 100); resolveDrain(); }
  else if (ph === 'pour') { Cook.cup = clamp(Cook.holdBase + held * holdRate('pour'), 0, 100); if (auto) Cook.cup = Math.min(Cook.cup, POUR_BAND.hi); resolvePour(); }
  else if (ph === 'sauce') { Cook.water = clamp(Cook.holdBase + held * holdRate('sauce'), 0, 100); resolveSauce(); }
  updatePotVisual();
}
function resolveWater() {
  const band = getWaterBand();
  if (Cook.water >= band.over) {
    Cook.waterOver = true; Cook.water = 100;
    try { Sound.buzz(); flash('red', 0.5); } catch (e) {}
    nudgeCook('물이 넘쳤어! (다음엔 살짝 적게!)');
    updatePotVisual();
    Cook.wait = { at: performance.now() + 650, phase: 'water', fn: function () { setCookPhase(Cook.cat === 'stir' ? 'noodle' : 'ingredients'); } };
    return;
  }
  if (Cook.water >= band.lo) {
    Cook.waterGood = true;
    try { Sound.ding(); } catch (e) {}
    setCookPhase(Cook.cat === 'stir' ? 'noodle' : 'ingredients');
    return;
  }
  try { Sound.buzz(); } catch (e) {}
  nudgeCook('물이 아직 부족해! 수위선까지 더 부어!');
  updatePotVisual();
}
function resolveDrain() {
  if (Cook.water > 25) { nudgeCook('물이 아직 많아! 조금 더 쪼르르~ (남은 ' + Math.round(Cook.water) + '%)'); updatePotVisual(); return; }
  if (Cook.water >= 10) {
    Cook.drainOver = false;
    try { Sound.ding(); } catch (e) {}
    nudgeCook('딱 좋아! ' + Math.round(Cook.water) + '% 남김 ✨');
    setCookPhase('sauce');
    return;
  }
  Cook.drainOver = true;
  try { Sound.buzz(); } catch (e) {}
  nudgeCook('너무 말랐어... (10~25%가 베스트!)');
  updatePotVisual();
  Cook.wait = { at: performance.now() + 600, phase: 'drain', fn: function () { setCookPhase('sauce'); } };
}
function resolvePour() {
  if (Cook.cup > POUR_BAND.hi) { overflowCup(); return; }
  if (Cook.cup < POUR_BAND.lo) { nudgeCook('아직 적정선 아래야! (' + Math.round(Cook.cup) + '%) 더 부어!'); updatePotVisual(); return; }
  const perfect = Cook.cup >= POUR_BAND.perfectLo && Cook.cup <= POUR_BAND.perfectHi;
  try { Sound.ding(); } catch (e) {}
  const grade = perfect
    ? { key: 'gold', label: Cook.item.name + ' 퍼펙트!', sub: '적정선 퍼펙트! · +₩500 팁 보너스', bonus: 500, tipMul: 1, perfect: true }
    : { key: 'ok', label: Cook.item.name + ' 완성!', sub: '적정선 ' + POUR_BAND.lo + '~' + POUR_BAND.hi + '% · 정상 서빙', bonus: 0, tipMul: 1, perfect: false };
  showCookResult(grade);
}
function overflowCup() {
  Cook.cupOver = true;
  try { Sound.buzz(); flash('red', 0.5); } catch (e) {}
  nudgeCook('콸콸! 거품이 넘쳤어... (적정선 ' + POUR_BAND.lo + '~' + POUR_BAND.hi + '%)');
  updatePotVisual();
  Cook.wait = { at: performance.now() + 750, phase: 'pour', fn: function () {
    showCookResult({ key: 'mush', label: '거품 넘침...', sub: '넘쳐서 흘렸어요 · 팁 -25%', bonus: 0, tipMul: 0.75, perfect: false });
  } };
}
function resolveSauce() {
  if (Cook.water > 90) {
    try { Sound.buzz(); flash('red', 0.5); } catch (e) {}
    nudgeCook('소스가 넘쳤어!');
    updatePotVisual();
    Cook.wait = { at: performance.now() + 600, phase: 'sauce', fn: function () { finishSotteok(true); } };
    return;
  }
  if (Cook.water < 65) { nudgeCook('소스가 아직 부족해! (' + Math.round(Cook.water) + '%) 더 발라!'); updatePotVisual(); return; }
  try { Sound.ding(); } catch (e) {}
  finishSotteok(false);
}
function finishSotteok(sauceOver) {
  let g = Cook.boilGrade ? Object.assign({}, Cook.boilGrade) : { key: 'ok', label: '소떡소떡 완성!', sub: '정상 조리 완료', bonus: 0, tipMul: 1, perfect: false };
  if (sauceOver) { if (g.perfect) { g.perfect = false; g.bonus = 0; } g.tipMul = Math.min(g.tipMul || 1, 0.85); g.sub = '소스가 넘쳤어요 · 팁 -15%'; }
  if (g.perfect) g.label = '노릇노릇 소떡!';
  else if (g.key === 'ok' && !sauceOver) g.label = '소떡소떡 완성!';
  showCookResult(g);
}
function finishCookDish() {
  // v6.0: 볶기/튀기기/찜 마무리 결과
  let g = Cook.boilGrade ? Object.assign({}, Cook.boilGrade) : { key: 'ok', label: (Cook.item.name || '요리') + ' 완성!', sub: '정상 조리 완료', bonus: 0, tipMul: 1, perfect: false };
  if (g.perfect) g.label = (Cook.item && Cook.item.goldLabel) || g.label;
  showCookResult(g);
}
function finishStir() {
  let g = Cook.boilGrade ? Object.assign({}, Cook.boilGrade) : { key: 'ok', label: '짜파게티 완성!', sub: '정상 조리 완료', bonus: 0, tipMul: 1, perfect: false };
  if (Cook.drainOver) { if (g.perfect) { g.perfect = false; g.bonus = 0; } g.tipMul = Math.min(g.tipMul || 1, 0.85); g.sub = '물을 너무 말려 짜짐... · 팁 -15%'; }
  if (g.perfect) g.label = '꼬들 ' + Cook.item.name + '!';
  else if (g.key === 'ok' && !Cook.drainOver) g.label = Cook.item.name + ' 완성!';
  else if (Cook.drainOver) g.label = '바짝 ' + Cook.item.name + '...';
  showCookResult(g);
}
function evalTiming(auto) {
  const v = Cook.boil;
  const cat = Cook.cat;
  const inZone = !auto && v >= Cook.zoneLo && v <= Cook.zoneHi;
  let grade;
  if (cat === 'cook') {
    // v6.0: 🍳 볶기/튀기기/찜 타이밍
    const nm = Cook.item ? Cook.item.name : '요리';
    const gl = (Cook.item && Cook.item.goldLabel) || (nm + '!');
    if (inZone) grade = { key: 'gold', label: gl, sub: (Cook.item.zoneName || '황금 타이밍') + ' 성공! · +₩500 팁 보너스', bonus: 500, tipMul: 1, perfect: true };
    else if (!auto && v >= 0.45 && v < Cook.zoneLo) grade = { key: 'ok', label: nm + ' 완성!', sub: '정상 조리 완료', bonus: 0, tipMul: 1, perfect: false };
    else if (v < 0.45) grade = { key: 'raw', label: '덜 익음...', sub: '조금 더 조리했어야 해요 · 팁 -25%', bonus: 0, tipMul: 0.75, perfect: false };
    else grade = { key: 'mush', label: '탔어...', sub: '너무 오래 조리했어요 · 팁 -30%', bonus: 0, tipMul: 0.7, perfect: false };
    try { Sound.fireOff(); } catch (e) {}
    Cook.boilGrade = grade;
    setCookPhase('finish');
    return;
  }
  if (cat === 'side') { // 소떡소떡 앞뒤 굽기
    if (inZone) grade = { key: 'gold', label: '노릇노릇!', sub: '앞뒤 굽기 황금 타이밍 · +₩500 팁 보너스', bonus: 500, tipMul: 1, perfect: true };
    else if (!auto && v >= 0.4 && v < Cook.zoneLo) grade = { key: 'ok', label: '노릇노릇!', sub: '정상 조리 완료', bonus: 0, tipMul: 1, perfect: false };
    else if (v < 0.4) grade = { key: 'raw', label: '덜 구움...', sub: '겉이 안 노릇해요 · 팁 -25%', bonus: 0, tipMul: 0.75, perfect: false };
    else grade = { key: 'mush', label: '탔어...', sub: '너무 오래 구웠어요 · 팁 -30%', bonus: 0, tipMul: 0.7, perfect: false };
    try { Sound.fireOff(); } catch (e) {}
    Cook.boilGrade = grade;
    setCookPhase('sauce');
    return;
  }
  if (inZone) grade = { key: 'gold', label: '꼬들면!', sub: '+₩800 서빙 팁 보너스', bonus: 800, tipMul: 1, perfect: true };
  else if (!auto && v >= 0.48 && v < Cook.zoneLo) grade = { key: 'ok', label: '괜찮음!', sub: '정상 조리 완료', bonus: 0, tipMul: 1, perfect: false };
  else if (v < 0.48) grade = { key: 'raw', label: '설익음...', sub: '면이 설었어요 · 팁 -40%', bonus: 0, tipMul: 0.6, perfect: false };
  else grade = { key: 'mush', label: '면 퍼짐...', sub: '불을 늦게 껐어요 · 팁 -40%', bonus: 0, tipMul: 0.6, perfect: false };
  try { Sound.fireOff(); } catch (e) {}
  if (Cook.waterOver && grade.perfect) grade = { key: 'ok', label: '괜찮음!', sub: '물이 넘쳐 꼬들면은 아쉽게!', bonus: 0, tipMul: 1, perfect: false };
  Cook.boilGrade = grade;
  if (cat === 'stir') { setCookPhase('drain'); return; }
  showCookResult(grade);
}
function showCookResult(grade) {
  Cook.phase = 'result';
  Cook.hold = false; Cook.wait = null;
  Cook.result = grade;
  Cook.resultT = 1.05;
  Cook.resultT0 = performance.now();
  Cook.resultDur = 1050;
  Cook.closing = false;
  const stamp = $('cr-stamp');
  if (stamp) { stamp.textContent = grade.label; stamp.className = 'cr-stamp ' + (grade.key || 'ok'); }
  const sub = $('cr-sub'); if (sub) sub.textContent = grade.sub || '';
  $('cook-stars').textContent = grade.perfect ? '⭐ 황금 별!' : (grade.spicy ? '⭐ 뚝딱 완성!' : '');
  $('cook-result').classList.remove('hidden');
  $('cook-hint').textContent = '냠! 완성 — 잠시 후 접시에 올라가요';
  $('cook-actions').innerHTML = '';
  $('cook-timing').classList.add('hidden');
  const pot = $('pot'); if (pot) pot.classList.remove('tilting', 'draining');
  renderCookSteps();
  try {
    if (grade.perfect) {
      Sound.perfect(); flash('gold', 0.7);
      const pp = cookPotPos();
      emitSparkBurst(pp[0], pp[1] + 0.18, pp[2], 22);
    } else if (grade.key === 'ok' || grade.key === 'gold' || grade.spicy) Sound.ding();
    else Sound.buzz();
  } catch (e) {}
  updatePotVisual();
}
function closeCookModal(completed) {
  if (!Cook.active) return;
  const order = Cook.order;
  const grade = Cook.result || { key: 'ok', label: '괜찮음!', sub: '', bonus: 0, tipMul: 1, perfect: false };
  Cook.active = false; Cook.closing = true; Cook.phase = 'idle'; Cook.result = null; Cook.hold = false; Cook.wait = null;
  cookModalEl.classList.add('hidden');
  S.modal = null;
  Cook.order = null;
  if (completed && order) {
    let b = order.burner >= 0 ? W.burners[order.burner] : null;
    if (!b || b.cooking !== order) b = null;
    finishCook(b, order, grade);
  }
}
function cookAct(act) {
  if (!Cook.active) return;
  try { Sound.unlock(); } catch (e) {}
  const cat = Cook.cat, item = Cook.item, ph = Cook.phase;
  if (cat === 'soup') {
    if (ph === 'ingredients') {
      const seq = ['noodle', 'soup', 'top'];
      if (act === seq[Cook.stage]) {
        Cook.stage++;
        Cook.added[act] = true;
        try { Sound.plop(); if (act === 'top') Sound.sizzle(); } catch (e) {}
        popPot();
        if (Cook.stage >= 3) setCookPhase('boil'); else renderCookPhase();
      } else if (seq.indexOf(act) >= 0) { try { Sound.buzz(); } catch (e) {} nudgeCook('순서대로! 면 → 스프 → ' + item.topping + '!'); }
    } else if (ph === 'boil') { if (act === 'fireoff') evalTiming(false); }
  } else if (cat === 'stir') {
    if (ph === 'noodle') {
      if (act === 'noodle') { Cook.stage = 1; try { Sound.plop(); } catch (e) {} popPot(); setCookPhase('boil'); }
    } else if (ph === 'boil') { if (act === 'fireoff') evalTiming(false); }
    else if (ph === 'sauce') {
      if (act === 'sauce') { Cook.stage = 2; try { Sound.pour(); Sound.plop(); } catch (e) {} popPot(); setCookPhase('stir'); }
    } else if (ph === 'stir') {
      if (act === 'stir') {
        Cook.stirCount++;
        try { Sound.stir(); Sound.sizzle(); } catch (e) {}
        popPot();
        if (Cook.stirCount >= 4) finishStir(); else renderCookPhase();
      }
    }
  } else if (cat === 'drink') {
    if (ph === 'prep') {
      if (act === 'ice') {
        if (Cook.iceCount < 2) {
          Cook.iceCount++;
          try { Sound.ice(); } catch (e) {}
          updateCupIce();
          if (Cook.iceCount >= 2) setCookPhase('pour'); else { nudgeCook('얼음 톡톡! 하나 더 넣거나 바로 따르자!'); renderCookPhase(); }
        }
      } else if (act === 'topour') { try { Sound.tap(); } catch (e) {} setCookPhase('pour'); }
    } else if (ph === 'can') {
      if (act === 'can') { Cook.canOpened = true; try { Sound.canCrack(); } catch (e) {} popPot(); setCookPhase('pour'); }
    }
  } else if (cat === 'cook') {
    // v6.0: 🍳 볶기/튀기기/찜 — ① 재료 → ② 타이밍 → ③ 마무리
    if (ph === 'prep') {
      if (act === 'prep') { Cook.stage = 1; try { Sound.plop(); Sound.sizzle(); } catch (e) {} popPot(); setCookPhase('boil'); }
    } else if (ph === 'boil') {
      if (act === 'fireoff') evalTiming(false);
    } else if (ph === 'finish') {
      if (act === 'finish') { Cook.stage = 3; try { Sound.pour(); Sound.plop(); } catch (e) {} popPot(); finishCookDish(); }
    }
  } else if (cat === 'side' && item.mini === 'chicken') {
    if (ph === 'stack') {
      const seq = ['rice', 'egg', 'chicken', 'sauce'];
      if (act === seq[Cook.stage]) {
        Cook.stage++;
        try { if (act === 'sauce') { Sound.pour(); Sound.plop(); } else { Sound.plop(); Sound.sizzle(); } } catch (e) {}
        popPot();
        if (Cook.stage >= 4) showCookResult({ key: 'gold', label: '치킨마요 완성!', sub: '밥 → 지단 → 치킨 → 마요+데리야끼 황금 순서!', bonus: 0, tipMul: 1, perfect: false, spicy: true });
        else renderCookPhase();
      } else if (seq.indexOf(act) >= 0) { try { Sound.buzz(); } catch (e) {} nudgeCook('순서대로! 밥 → 지단 → 치킨 → 마요+데리야끼!'); }
    }
  } else if (cat === 'side' && item.mini === 'sotteok') {
    if (ph === 'stack') {
      const seq = ['tteok', 'sausage'];
      if (act === seq[Cook.stage]) {
        Cook.stage++;
        try { Sound.plop(); } catch (e) {}
        popPot();
        if (Cook.stage >= 2) setCookPhase('grill'); else renderCookPhase();
      } else if (seq.indexOf(act) >= 0) { try { Sound.buzz(); } catch (e) {} nudgeCook('순서대로! 떡 → 소시지!'); }
    } else if (ph === 'grill') { if (act === 'fireoff') evalTiming(false); }
  }
  updatePotVisual();
}
function updateCook(dt) {
  if (!Cook.active) return;
  const nowMs = performance.now();
  if (Cook.phase === 'result') {
    Cook.resultT = Math.max(0, (Cook.resultDur - (nowMs - Cook.resultT0)) / 1000);
    if (Cook.resultT <= 0 && !Cook.closing) closeCookModal(true);
    return;
  }
  if (Cook.wait) {
    if (nowMs >= Cook.wait.at) { const w = Cook.wait; Cook.wait = null; if (Cook.active && Cook.phase === w.phase) w.fn(); }
    if (!Cook.active) return;
  }
  const ph = Cook.phase;
  if (Cook.hold) {
    const held = Math.max(0, (nowMs - Cook.holdT0) / 1000);
    Cook.holdSndT -= dt;
    if (ph === 'water') {
      const band = getWaterBand();
      Cook.water = clamp(Cook.holdBase + held * holdRate('water'), 0, 100);
      if (Cook.holdSndT <= 0) { Cook.holdSndT = 0.15; try { Sound.pour(); } catch (e) {} }
      updatePotVisual();
      if (Cook.water >= band.over) endHold(true);
    } else if (ph === 'drain') {
      Cook.water = clamp(Cook.holdBase - held * holdRate('drain'), 0, 100);
      if (Cook.holdSndT <= 0) { Cook.holdSndT = 0.18; try { Sound.drain(); } catch (e) {} }
      updatePotVisual();
      if (Cook.water <= 0) endHold(true);
    } else if (ph === 'pour') {
      Cook.cup = clamp(Cook.holdBase + held * holdRate('pour'), 0, 100);
      if (Cook.holdSndT <= 0) { Cook.holdSndT = 0.14; try { Sound.pour(); } catch (e) {} }
      updatePotVisual();
      if (Cook.cup >= POUR_BAND.hi) endHold(true);
    } else if (ph === 'sauce') {
      Cook.water = clamp(Cook.holdBase + held * holdRate('sauce'), 0, 100);
      if (Cook.holdSndT <= 0) { Cook.holdSndT = 0.18; try { Sound.pour(); } catch (e) {} }
      updatePotVisual();
      if (Cook.water >= 90) endHold(true);
    }
    return;
  }
  if (ph === 'boil' || ph === 'grill') {
    Cook.boil = clamp((nowMs - Cook.boilT0) / 1000 / Cook.boilDur, 0, 1);
    Cook.boilSndT -= dt;
    if (Cook.boilSndT <= 0) {
      Cook.boilSndT = rnd(0.1, 0.22);
      try { Sound.bubble(); } catch (e) {}
      const pp = cookPotPos();
      emitBoilBubble(pp[0], pp[1] + 0.1, pp[2]);
    }
    Cook.puffT -= dt;
    if (Cook.puffT <= 0) { Cook.puffT = rnd(0.12, 0.22); const pp2 = cookPotPos(); emitSteamPuff(pp2[0], pp2[1] + 0.12, pp2[2], true); }
    updateTimingVisual();
    if (Cook.boil >= 1) { Cook.boil = 1; evalTiming(true); }
  } else if (ph === 'ingredients' || ph === 'stack' || ph === 'prep' || ph === 'can' || ph === 'noodle' || ph === 'sauce' || ph === 'stir' || ph === 'finish') {
    Cook.puffT -= dt;
    if (Cook.puffT <= 0) {
      Cook.puffT = rnd(0.24, 0.42);
      const pp3 = cookPotPos();
      emitSteamPuff(pp3[0], pp3[1] + 0.1, pp3[2], false);
    }
  }
}
/* =========================================================
   v6.0: 🍿 과자 패러디 빠른 서빙 미니게임 (#snack-modal)
   - 진열대에서 주문한 과자 집기(3지선다) → 📷 바코드 찍기 → 🛍️ 봉투에 담아 건네기!
   - 빠를수록(+실수 0) 팁 보너스 +₩300 · 모달 동안 월드 시간 정지
   ========================================================= */
const snackModalEl = $('snack-modal');
const Snack = { active: false, order: null, item: null, phase: 'idle', t0: 0, wrong: 0, result: null, resultT: 0, resultT0: 0, resultDur: 950, closing: false };
const SNACK_POOL = ['saewook', 'pokerchip', 'oyuts', 'mijju', 'gamjazang', 'onestick', 'pringles'];
function openSnackModal(order) {
  if (!order || S.mode !== 'playing') return;
  try { closePosDrawer(); } catch (e) {}
  const item = order.item;
  Snack.active = true; Snack.order = order; Snack.item = item; Snack.phase = 'pick'; Snack.t0 = performance.now(); Snack.wrong = 0; Snack.result = null; Snack.closing = false;
  S.modal = 'snack';
  try { toastRoot.innerHTML = ''; } catch (e) {}
  $('snack-icon').textContent = item.icon;
  $('snack-name').textContent = item.name;
  $('snack-seat').textContent = order.seatId + '번';
  $('snack-stars').textContent = '';
  $('snack-result').classList.add('hidden');
  if (snackModalEl) snackModalEl.classList.remove('hidden');
  renderSnackPhase();
  try { Sound.ui(); } catch (e) {}
}
function closeSnackModal(completed) {
  if (!Snack.active) return;
  const order = Snack.order;
  const grade = Snack.result || { key: 'ok', label: (Snack.item ? Snack.item.name : '과자') + ' 완성!', sub: '', bonus: 0, tipMul: 1, perfect: false };
  Snack.active = false; Snack.closing = true; Snack.phase = 'idle'; Snack.result = null;
  try { if (snackModalEl) snackModalEl.classList.add('hidden'); } catch (e) {}
  if (S.modal === 'snack') S.modal = null;
  Snack.order = null;
  if (completed && order) finishCook(null, order, grade);
}
function snackStepsRender() {
  const el = $('snack-steps'); if (!el) return;
  const steps = ['① 과자 집기', '② 바코드 찍기', '③ 봉투에 담아 건네기'];
  const cur = Snack.phase === 'pick' ? 0 : Snack.phase === 'scan' ? 1 : Snack.phase === 'bag' ? 2 : 3;
  let h = '';
  for (let i = 0; i < steps.length; i++) h += '<span class="cs-chip ' + (i < cur ? 'done' : (i === cur ? 'on' : '')) + '">' + (i < cur ? '✓ ' : '') + steps[i] + '</span>';
  el.innerHTML = h;
}
function renderSnackPhase() {
  snackStepsRender();
  const stage = $('snack-stage'), hint = $('snack-hint'), acts = $('snack-actions');
  if (!stage) return;
  const item = Snack.item;
  if (Snack.phase === 'pick') {
    const others = SNACK_POOL.filter(function (x) { return x !== item.id; });
    const picks = [item.id];
    let guard = 0;
    while (picks.length < 3 && guard++ < 50) { const c = pick(others); if (picks.indexOf(c) < 0) picks.push(c); }
    for (let i = picks.length - 1; i > 0; i--) { const j = rndInt(0, i); const t = picks[i]; picks[i] = picks[j]; picks[j] = t; }
    let h = '<div class="snack-shelf">';
    picks.forEach(function (pid) {
      const m = MENU_BY_ID[pid];
      h += '<button class="snack-item" type="button" data-pid="' + pid + '"><i>' + m.icon + '</i><b>' + m.name + '</b></button>';
    });
    h += '</div>';
    stage.innerHTML = h;
    if (hint) hint.textContent = '진열대에서 [' + item.icon + ' ' + item.name + ']을 찾아 탭! 빠를수록 팁 UP!';
    if (acts) acts.innerHTML = '';
    const its = stage.querySelectorAll('.snack-item');
    for (let i = 0; i < its.length; i++) its[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Snack.active || Snack.phase !== 'pick') return;
      const pid = this.getAttribute('data-pid');
      if (pid === item.id) { this.classList.add('ok'); Snack.phase = 'scan'; try { Sound.tap(); Sound.canCrack(); } catch (er) {} renderSnackPhase(); }
      else { Snack.wrong++; this.classList.add('bad'); try { Sound.buzz(); } catch (er) {} if (hint) hint.textContent = '그게 아니야! 찾는 과자: [' + item.icon + ' ' + item.name + ']'; }
    }, { passive: false });
  } else if (Snack.phase === 'scan') {
    stage.innerHTML = '<div class="snack-scan"><div class="snack-pk">' + item.icon + ' ' + item.name + '</div><div class="snack-beam" id="snack-beam">|||||||||||||</div><div class="snack-code">BARCODE · ' + (100000 + (item.id.length * 7331) % 899999) + '</div></div>';
    if (hint) hint.textContent = '바코드 리더기에 대고 [📷 바코드 찍기!]를 탭!';
    if (acts) {
      acts.innerHTML = '<button type="button" class="cook-btn go" id="snack-go">📷 바코드 찍기!</button>';
      const b = $('snack-go');
      if (b) b.addEventListener('pointerdown', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (!Snack.active || Snack.phase !== 'scan') return;
        const beam = $('snack-beam'); if (beam) beam.classList.add('on');
        Snack.phase = 'bag'; try { Sound.ding(); } catch (er) {}
        setTimeout(function () { if (Snack.active && Snack.phase === 'bag') renderSnackPhase(); }, 220);
      }, { passive: false });
    }
  } else if (Snack.phase === 'bag') {
    stage.innerHTML = '<div class="snack-bag" id="snack-bag">🛍️<div class="snack-bag-item">' + item.icon + ' ' + item.name + '</div></div><div class="snack-ok">삑! 계산 완료 — 봉투에 쏙!</div>';
    if (hint) hint.textContent = '봉투에 담았다! [🛍️ 건네주기!]를 탭하면 서빙 완료!';
    if (acts) {
      acts.innerHTML = '<button type="button" class="cook-btn go" id="snack-go">🛍️ 건네주기!</button>';
      const b = $('snack-go');
      if (b) b.addEventListener('pointerdown', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (!Snack.active || Snack.phase !== 'bag') return;
        finishSnack();
      }, { passive: false });
    }
  }
}
function finishSnack() {
  const sec = (performance.now() - Snack.t0) / 1000;
  const fast = sec <= 6 && Snack.wrong === 0;
  const ok = sec <= 11 && Snack.wrong <= 1;
  const nm = Snack.item.name;
  const grade = fast ? { key: 'gold', label: nm + ' 빠른 서빙!', sub: '⚡ ' + sec.toFixed(1) + '초 완료! · +₩300 팁 보너스', bonus: 300, tipMul: 1, perfect: true }
    : (ok ? { key: 'ok', label: nm + ' 서빙!', sub: sec.toFixed(1) + '초 · 정상 서빙', bonus: 0, tipMul: 1, perfect: false }
      : { key: 'mush', label: nm + ' 늦은 서빙...', sub: sec.toFixed(1) + '초 걸림 · 팁 -20%', bonus: 0, tipMul: 0.8, perfect: false });
  Snack.phase = 'result'; Snack.result = grade; Snack.resultT0 = performance.now(); Snack.resultDur = 950; Snack.resultT = 0.95;
  const stamp = $('snack-stamp'); if (stamp) { stamp.textContent = grade.label; stamp.className = 'cr-stamp ' + grade.key; }
  const sub = $('snack-sub'); if (sub) sub.textContent = grade.sub;
  $('snack-stars').textContent = grade.perfect ? '⚡ 빠른 서빙!' : '';
  $('snack-result').classList.remove('hidden');
  const hint = $('snack-hint'); if (hint) hint.textContent = '삑! 계산 완료 — 잠시 후 진열대에 올라가요';
  const acts = $('snack-actions'); if (acts) acts.innerHTML = '';
  snackStepsRender();
  try { if (grade.perfect) { Sound.perfect(); flash('gold', 0.6); } else if (grade.key === 'ok') Sound.ding(); else Sound.buzz(); } catch (e) {}
}
function updateSnack(dt) {
  if (!Snack.active) return;
  if (Snack.phase === 'result') {
    Snack.resultT = Math.max(0, (Snack.resultDur - (performance.now() - Snack.resultT0)) / 1000);
    if (Snack.resultT <= 0 && !Snack.closing) closeSnackModal(true);
  }
}

/* 이전 버전 호환 별칭 (테스트/외부 참조) */
function startPour() { beginHold(); }
function stopPour(auto) { endHold(auto); }
function tapPour() { beginHold(); endHold(false); }
function evalBoilOff(auto) { evalTiming(auto); }
// 조리 모달 액션 버튼 위임
try {
  const _cookActions = $('cook-actions');
  if (_cookActions) {
    _cookActions.addEventListener('click', function (e) {
      try {
        const t = e.target;
        const btn = t && t.closest ? t.closest('[data-act]') : null;
        if (!btn) return;
        if (btn.id === 'btn-hold') return; // 홀드 버튼은 pointer 이벤트로 처리
        cookAct(btn.getAttribute('data-act'));
      } catch (err) {}
    });
  }
} catch (e) {}

/* =========================================================
   신분증 검사 모달 — 전국 주소 + 좌: 증명사진 / 우: 실제 손님 얼굴 대조
   ========================================================= */
const idModalEl = $('id-modal');
const CUT_LABEL_DOOR = '🚫 입장 컷!';
const CUT_LABEL_SEAT = '🚪 퇴실 컷!';
function openIDModal(subject, ctx) {
  try { toastRoot.innerHTML = ''; } catch (e) {}
  S.modal = 'id';
  // v6.0.2 (#15876): 'smoke' = 🚬 흡연실 미성년자 몰래 흡연 신분증 검사 (같은 #id-modal 재사용!)
  S.idContext = ctx === 'seat' ? 'seat' : (ctx === 'smoke' ? 'smoke' : 'door');
  S.idGuest = subject;
  S.idSmoke = (ctx === 'smoke') ? (subject.smoke || null) : null;
  S.idMax = S.cfg.idTime;
  S.idTimer = S.idMax;
  S.idTimedOut = false;
  const d = subject.data;
  if (S.idContext === 'smoke') {
    $('idm-title').textContent = '🪪 흡연실 신분증 검사';
    const ckEl = $('id-clock'); if (ckEl) ckEl.textContent = '🚬 흡연실';
    $('btn-id-cut-lbl').textContent = '🚫 퇴짜!';
    $('idm-rule').innerHTML = '흡연실 미성년자 의심! <b>2008.01.01 이전 출생</b> = 성인 · 미성년이면 <b>퇴짜(퇴실)!</b> 생년월일·얼굴·주소를 꼼꼼히 확인하세요!';
    $('id-claim-name').textContent = d.claimedName + ' (어… 성인이에요!)';
  } else if (S.idContext === 'seat') {
    $('idm-title').textContent = '🪪 야간 신분증 검사 — ' + subject.seat.id + '번석';
    const ckEl = $('id-clock'); if (ckEl) ckEl.textContent = '22:00';
    $('btn-id-cut-lbl').textContent = CUT_LABEL_SEAT;
    $('idm-rule').innerHTML = '22:00 지났어요! <b>안 나간 손님 전수 검사</b> · <b>2008.01.01 이전 출생</b> = 성인 · 미성년/위조면 <b>퇴실 컷!</b>';
    $('id-claim-name').textContent = d.claimedName + ' (안 나갈래요)';
  } else {
    $('idm-title').textContent = '🪪 신분증 검사 — 22:00 야간 컷';
    const ckEl = $('id-clock'); if (ckEl) ckEl.textContent = '22:00';
    $('btn-id-cut-lbl').textContent = CUT_LABEL_DOOR;
    $('idm-rule').innerHTML = '2027년 기준 <b>성인 = 2008.01.01 이전 출생</b> · <b>사진 ↔ 실제 얼굴</b>·이름 불일치면 <b>입장 컷!</b>';
    $('id-claim-name').textContent = d.claimedName;
  }
  $('id-name').textContent = d.idName;
  $('id-birth').textContent = birthStr(d.birth);
  $('id-num').textContent = d.idNum;
  $('id-addr').textContent = d.addr;
  const sealEl = $('id-seal');
  if (sealEl) sealEl.textContent = d.seal || '';
  const cvP = $('id-photo');
  const cvA = $('id-actual');
  if (cvP) drawPortrait(cvP.getContext('2d'), cvP.width, cvP.height, d.photoLook, 'id');
  if (cvA) drawPortrait(cvA.getContext('2d'), cvA.width, cvA.height, d.look, 'live');
  $('id-timer-fill').style.width = '100%';
  idModalEl.classList.remove('hidden');
  try { Sound.stamp(); Sound.ui(); } catch (e) {}
}
function closeIDModal() {
  S.modal = null;
  S.idGuest = null;
  S.idSmoke = null;
  idModalEl.classList.add('hidden');
}
function decideID(pass, timedOut) {
  const subj = S.idGuest;
  if (!subj) return;
  const ctx = S.idContext;
  const d = subj.data;
  const svSmoke = S.idSmoke;
  closeIDModal();
  S.stats.idChecks++;
  // v6.0.2 (#15876): 🚬 흡연실 미성년자 — 생년월일 확인 후 [🚫 퇴짜!]면 적발(+₩3,000 · 입구로 퇴장!)
  if (ctx === 'smoke') {
    if (pass === false) {
      S.stats.idCorrect++;
      try { Sound.stamp(); Sound.alarm(); } catch (e) {}
      const sv = svSmoke || SmokeRoom.active.find(function (x) { return x.kind === 'smoke_minor'; });
      smokeMinorCaught(sv);
    } else {
      S.stats.idWrong++;
      try { Sound.fail(); } catch (e) {}
      toast(timedOut ? '⏰ 시간 초과! 미성년자 흡연자를 그냥 보내줬다... 멘탈 -1' : '😤 미성년자 흡연자를 성인으로 통과시켰다! 멘탈 -1', 'bad', 1800);
      loseMental(1);
      addUnhappy('smoke_minor_pass');
    }
    return;
  }
  const correct = (pass === d.correctPass);
  if (ctx === 'seat') { decideSeatID(subj, pass, correct, timedOut); return; }
  const g = subj;
  if (correct) {
    S.stats.idCorrect++;
    try { Sound.stamp(); } catch (e) {}
    flash('green', 0.75);
    spawnFloat(timedOut ? '⏰ 정답!' : '촥! 정확!', [g.x, 1.75, g.z], '#7dffc4', 1.0);
    toast(timedOut ? '⏰ 시간 초과 — 운 좋게 정답!' : '🪪 촥! 정확한 신분증 검사!', 'good', 1100);
  } else {
    S.stats.idWrong++;
    try { Sound.fail(); } catch (e) {}
    if (pass) {
      S.stats.wrongPass++;
      toast(d.type === 'minor' ? '🚨 미성년자를 들여보냈다! 멘탈 -1' : '🚨 위조 신분증을 못 걸렀다! 멘탈 -1', 'bad', 1700);
    } else {
      toast('😤 성인 손님을 쫓아냈다! 멘탈 -1', 'bad', 1600);
    }
    loseMental(1);
    if (S.mode !== 'playing') return;
  }
  if (pass) {
    g.state = 'passed';
    g.patience = Math.max(g.patience, 12);
    trySeatPassedGuests();
  } else {
    try { Sound.doorBell(); } catch (e) {}
    sendGuestAway(g);
  }
}
function decideSeatID(c, pass, correct, timedOut) {
  const seat = c.seat;
  const d = c.data;
  if (!seat || seat.customer !== c) return;
  c.check = null;
  if (correct && pass) {
    // 성인 정상 → 자리 유지 + 통과 수당
    S.stats.idCorrect++; S.stats.nightPass++;
    const bonus = 600;
    S.tips += bonus; S.stats.nightBonus += bonus;
    try { Sound.stamp(); } catch (e) {}
    flash('green', 0.75);
    spawnFloat('🪪 통과! +₩600', [seat.x, 1.95, seat.z], '#7dffc4', 1.1);
    toast('✅ ' + seat.id + '번 성인 확인! 자리 유지 +₩600 수당', 'good', 1300);
    updateMoneyHud();
  } else if (correct && !pass) {
    // 미성년/위조 적발 → 즉시 퇴실 컷 + 적발 보너스
    S.stats.idCorrect++; S.stats.nightCut++;
    const bonus = 1500;
    S.tips += bonus; S.stats.nightBonus += bonus;
    try { Sound.fanfare(); } catch (e) {}
    flash('gold', 0.8);
    spawnFloat('🚪 퇴실 컷! +₩1,500', [seat.x, 1.95, seat.z], '#ffe14d', 1.2);
    toast('🚨 ' + seat.id + '번 ' + (d.type === 'minor' ? '미성년' : '위조 신분증') + ' 적발! 퇴실 컷! +₩1,500', 'gold', 1700);
    startLeaving(seat, 'curfew');
    trySeatPassedGuests();
    updateMoneyHud();
  } else {
    S.stats.idWrong++;
    try { Sound.fail(); } catch (e) {}
    if (pass) {
      S.stats.wrongPass++;
      S.combo = 0; updateComboHud();
      c.stayT = Math.min(c.stayT, 16);
      toast('🚨 미성년/위조를 통과시켰다! 멘탈 -1', 'bad', 1700);
    } else {
      toast('😤 성인 손님을 퇴실시켰다! 멘탈 -1', 'bad', 1600);
      startLeaving(seat, 'curfew');
      trySeatPassedGuests();
    }
    loseMental(1);
  }
}
function updateIDTimer(dt) {
  if (S.modal !== 'id' || !S.idGuest) return;
  S.idTimer -= dt;
  const ratio = clamp(S.idTimer / S.idMax, 0, 1);
  $('id-timer-fill').style.width = (ratio * 100).toFixed(1) + '%';
  if (S.idTimer <= 0) {
    S.idTimedOut = true;
    if (S.idContext !== 'smoke') toast('⏰ 시간 초과! 그냥 들여보냈다...', 'bad', 1300);
    decideID(true, true);
  }
}

/* =========================================================
   🚨 22:00 정각 이벤트 — 퇴실 안내 방송 + 안 나간 손님 전수 검사
   ========================================================= */
function showCurfewBanner() {
  const el = $('curfew-banner');
  if (!el) return;
  el.innerHTML = '<div class="cb-main">📢 “10시가 되었습니다. 청소년 손님은 퇴실해 주세요.”</div><div class="cb-sub">🚨 22:00 야간 모드 — 안 나간 손님 전수 신분증 검사 · 신규 입장도 검사 필수!</div>';
  el.classList.remove('hidden', 'out');
  clearTimeout(showCurfewBanner._t);
  showCurfewBanner._t = setTimeout(function () {
    el.classList.add('out');
    setTimeout(function () { el.classList.add('hidden'); el.classList.remove('out'); }, 420);
  }, 4200);
}
function triggerTenPM() {
  if (S.tenPMDone) return;
  S.tenPMDone = true; S.night = true;
  if (W.cutSign) W.cutSign.visible = true;
  try { Sound.curfew(); } catch (e) {}
  showCurfewBanner();
  flash('red', 0.6);
  // 22:00 전에 이미 앉아 있던 손님들: 착한 손님은 자진 퇴실, 나머지는 좌석 신분증 검사!
  const seated = S.seats.filter((s) => s.customer && s.customer.preNight);
  const list = seated.slice().sort(function () { return Math.random() - 0.5; });
  let stayed = 0, left = 0;
  list.forEach(function (seat) {
    const c = seat.customer;
    if (!c) return;
    const minorish = c.data && c.data.correctPass === false;
    const pLeave = minorish ? 0.55 : 0.1;
    const mustStay = (stayed === 0 && left === list.length - 1);
    if (!mustStay && Math.random() < pLeave) {
      spawnFloat('넵~ 갑니다!', [seat.x, 1.78, seat.z + 0.2], '#9fe8ff', 1.5);
      startLeaving(seat, 'curfew');
      S.stats.leftEarly = (S.stats.leftEarly || 0) + 1;
      left++;
    } else {
      stayed++;
      if (seat.state !== 'entering') assignSeatCheck(seat);
      // entering 중이면 다 앉는 순간 updateSeats가 assignSeatCheck 처리
    }
  });
  trySeatPassedGuests();
  if (stayed > 0) toast('🚨 22:00 야간 모드! 안 나간 ' + stayed + '명 전수 신분증 검사!', 'bad', 2200);
  else toast('🚨 22:00 야간 모드! 이제부터 신규 입장 신분증 검사 필수!', 'bad', 2200);
  updateHudFrame();
}

/* =========================================================
   HUD · 버블 갱신
   ========================================================= */
const hudEl = $('hud');
const controlsEl = $('controls');
const sideBtnsEl = $('side-btns');
let lastHeartsKey = '';
let lastClock = '', lastTimeTxt = '', lastPhaseTxt = '', lastClockNight = null;

function updateDayHud() { $('hud-day').textContent = S.day + '일차'; }
function updateHeartsHud(pop) {
  const key = S.mental + '/' + S.mentalMax;
  if (key !== lastHeartsKey) {
    lastHeartsKey = key;
    const box = $('hud-hearts');
    let html = '';
    for (let i = 0; i < S.mentalMax; i++) html += '<span' + (i < S.mental ? '' : ' class="off"') + '>❤️</span>';
    box.innerHTML = html;
    if (pop) {
      box.classList.remove('pop');
      void box.offsetWidth;
      box.classList.add('pop');
    }
  }
}
function updateMoneyHud() { $('hud-money').textContent = Math.round(S.tips).toLocaleString('en-US'); }
function updateComboHud() {
  const el = $('hud-combo');
  el.textContent = '🔥 ' + S.combo + '콤보';
  el.classList.toggle('on', S.combo >= 2);
}
function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}
/* ---- v5.6: 4단계 타임존 배지·조명·분위기 전환 ---- */
const ZONE_MOODS = {
  morning: { bg: 0x1a1320, fog: 0x241a26, hemiSky: 0xffe2b8, hemiGnd: 0x5a4034, hemiI: 1.18, dirC: 0xffd9a8, dirI: 1.02, pink: 0.42, cyan: 0.5 },
  kid:     { bg: 0x081222, fog: 0x0a1626, hemiSky: 0xdcecff, hemiGnd: 0x3a3a78, hemiI: 1.12, dirC: 0xffffff, dirI: 1.0, pink: 0.72, cyan: 0.82 },
  normal:  { bg: 0x05060f, fog: 0x05060f, hemiSky: 0xc2d2ff, hemiGnd: 0x3a2a66, hemiI: 1.05, dirC: 0xfff3e4, dirI: 0.95, pink: 0.6, cyan: 0.6 },
  adult:   { bg: 0x160410, fog: 0x1a050f, hemiSky: 0xff9ab8, hemiGnd: 0x4a1030, hemiI: 0.98, dirC: 0xffc8d8, dirI: 0.88, pink: 1.05, cyan: 0.42 }
};
function zoneToneOf(z) { return z ? (z.tone || 'normal') : 'normal'; }
function applyZoneMood(z) {
  const tone = zoneToneOf(z);
  const m = ZONE_MOODS[tone] || ZONE_MOODS.normal;
  try { if (document.body) document.body.setAttribute('data-zone', tone); const st = $('stage'); if (st) st.setAttribute('data-zone', tone); } catch (e) {}
  try {
    if (scene && scene.background && scene.background.setHex) scene.background.setHex(m.bg);
    if (scene && scene.fog && scene.fog.color && scene.fog.color.setHex) scene.fog.color.setHex(m.fog);
    if (renderer && renderer.setClearColor) renderer.setClearColor(m.bg, 1);
    if (hemiLight) { hemiLight.color.setHex(m.hemiSky); if (hemiLight.groundColor && hemiLight.groundColor.setHex) hemiLight.groundColor.setHex(m.hemiGnd); hemiLight.intensity = m.hemiI; }
    if (dirLight) { dirLight.color.setHex(m.dirC); dirLight.intensity = m.dirI; }
    if (pinkFill) pinkFill.intensity = m.pink;
    if (cyanFill) cyanFill.intensity = m.cyan;
  } catch (e) {}
}
function resetZoneMood() { applyZoneMood(null); }
function applyZone(z, silent) {
  if (!z) return;
  S.zone = z.id;
  const el = $('hud-phase');
  if (el) { el.textContent = z.label; el.className = 'phase-tag zone-' + z.id; }
  lastPhaseTxt = z.label;
  applyZoneMood(z);
  if (!silent) {
    try { Sound.zone(z.tone); } catch (e) {}
    try { toast(z.label + ' 시작! ' + z.desc, z.tone === 'adult' ? 'bad' : (z.tone === 'normal' ? '' : 'gold'), 2400); } catch (e) {}
    try { flash(z.tone === 'adult' ? 'red' : (z.tone === 'kid' ? 'gold' : 'green'), 0.3); } catch (e) {}
  }
}
function updateHudFrame() {
  const remain = Math.max(0, S.cfg.shiftLen - S.time);
  const tt = fmtTime(remain);
  if (tt !== lastTimeTxt) { lastTimeTxt = tt; $('hud-time').textContent = tt; }
  $('shift-fill').style.width = (clamp(remain / S.cfg.shiftLen, 0, 1) * 100).toFixed(1) + '%';
  // v5.6: 모드별 HUD — 🌙 야간(자유입장/야간 단속) · ☀️ 종일/♾️ 무한(4단계 타임존 배지 + 조명 전환)
  const gmin = gameMinutesAt(S.time);
  const ck = fmtClockMin(gmin);
  if (ck !== lastClock) { lastClock = ck; const el = $('hud-clock'); if (el) el.textContent = ck; }
  if (S.cfg.isKid) {
    // v6.0.1: 🧒 잼민이 모드 — 상단 배지 '🧒 잼민이 모드' 고정 (13:00~18:00 내내)
    const z = zoneAt(S.time) || ZONES.kidmode;
    if (z.id !== S.zone) applyZone(z, S.time < 0.25);
    if (lastClockNight !== false) { lastClockNight = false; const el = $('hud-clock'); if (el) el.classList.remove('night'); }
    return;
  }
  if (S.cfg.isFull) {
    const z = zoneAt(S.time) || ZONES.normal;
    if (z.id !== S.zone) applyZone(z, S.time < 0.25);   // 출근 직후 첫 세팅은 조용히, 이후 전환은 토스트+효과음+조명!
    const night = gmin >= S.cfg.nightMin;
    if (night !== lastClockNight) {
      lastClockNight = night;
      const el = $('hud-clock'); if (el) el.classList.toggle('night', night);
    }
    return;
  }
  const night = gmin >= TIME_SCALE.nightMin;
  if (night !== lastClockNight) {
    lastClockNight = night;
    const el = $('hud-clock'); if (el) el.classList.toggle('night', night);
  }
  const ptxt = night ? '야간 단속' : '자유입장';
  if (ptxt !== lastPhaseTxt || (function () { const el = $('hud-phase'); return el && el.textContent !== ptxt; })()) {
    lastPhaseTxt = ptxt;
    const el = $('hud-phase');
    if (el) { el.textContent = ptxt; el.className = 'phase-tag ' + (night ? 'night' : 'free'); }
  }
}
function refreshMuteIcon() {
  const m = Sound.isMuted();
  $('btn-mute').textContent = m ? '🔇' : '🔊';
  const hm = $('btn-home-mute'); if (hm) hm.textContent = m ? '🔇 소리 OFF' : '🔊 소리 ON';
}
function toggleMute() {
  Sound.setMuted(!Sound.isMuted());
  refreshMuteIcon();
  Sound.unlock();
  Sound.ui();
}

function seatRemainMin(c) { const sm = (S.cfg && S.cfg.secPerGameMin) || TIME_SCALE.secPerGameMin; return Math.max(0, Math.ceil(c.stayT / sm)); }
function ringHtml(core, cls) { return '<div class="b-ring' + (cls ? ' ' + cls : '') + '"><div class="b-core">' + core + '</div></div>'; }

function updateBubbles() {
  // 좌석 버블 (24석 손도면)
  for (let si = 0; si < W.seats.length; si++) {
    const seat = W.seats[si];
    const c = seat.customer;
    const id = 'seat_' + seat.id;
    const num = seat.id;
    if (seat.locked && !c) { setBubble(id, null); continue; }
    if (c && c.villain) {
      const v = c.villain, vdef = villainDefOf(v);
      const isKid = v.kind === 'running_kid';
      if (isKid && v.state === 'returning') {
        setBubble(id, { html: '<div class="b-chip amber">😅 <span class="num">' + num + '번</span> 자리로 복귀 중...</div>', pos: [c.x, 1.3, c.z], p: 60 });
        continue;
      }
      const smallStand = (v.kind === 'kid_hide' || v.kind === 'kid_bother' || v.kind === 'kid_block');
      const bubbleY = isKid ? 1.4 : (smallStand ? 1.06 : 2.05);
      if (v.quoteT > 0) {
        setBubble(id, {
          html: '<div class="b-say"><span class="bs-ico">' + vdef.icon + '</span> “' + (v.quote || vdef.quote) + '”</div><div class="b-tag hot">' + num + '번 ' + vdef.short + '</div>',
          pos: [c.x, bubbleY + 0.02, c.z], p: 97, onTap: function () { seatTap(seat); }
        });
      } else {
        const engaged = !isKid && (smallStand ? albaDist(c.x, c.z) < 1.5 : albaDist(seat.sx, seat.sz) < 1.3);
        setBubble(id, {
          html: ringHtml(vdef.icon, 'urgent') + '<div class="b-tag hot">' + num + '번 ' + (isKid ? (v.sneak ? '🛑 퇴실!' : '🛑 제지!') : (engaged ? vdef.icon + ' 대응!' : vdef.short)) + '</div>',
          pos: [c.x, bubbleY, c.z], ring: clamp(v.t / v.dur, 0, 1), ringColor: '#ff4d5e', pulse: true, p: 96,
          onTap: function () { seatTap(seat); }
        });
      }
      continue;
    }
    if (c && c.angry) {
      const engaged = alba.calmSeatId === seat.id && dist2(alba.x, alba.z, seat.sx, seat.sz) < 0.6;
      setBubble(id, {
        html: ringHtml('💢', 'urgent') + '<div class="b-dots"><i></i><i></i><i></i></div><div class="b-tag hot">' + num + '번 ' + (engaged ? '🥤 콕콕 진정!' : '탭해서 진정!') + '</div>',
        pos: seatOrderPos(seat), ring: c.angry.t / c.angry.dur, ringColor: '#ff4d5e', dots: c.angry.gauge, p: 95,
        onTap: function () { seatTap(seat); }
      });
      continue;
    }
    if (c && c.check && !c.check.done) {
      const ratio = clamp(c.check.t / c.check.dur, 0, 1);
      setBubble(id, {
        html: ringHtml('🪪', 'urgent') + '<div class="b-tag night">' + num + '번 ' + (ratio < 0.34 ? '⏰ 빨리 검사!' : '신분증 검사!') + '</div><div class="b-tag dim">⏳ ' + Math.ceil(c.check.t) + '초</div>',
        pos: seatOrderPos(seat), ring: ratio, ringColor: ratio < 0.34 ? '#ff4d5e' : '#ff3ea5', pulse: true, p: 100,
        onTap: function () { seatTap(seat); }
      });
      continue;
    }
    // v5: 민원 접수된 좌석은 작은 민원 칩 (v6.0.4: 빌런 손님 2건이면 ×2 표시)
    const cqList = (typeof seatQueuedComplaints === 'function') ? seatQueuedComplaints(seat) : [];
    if (cqList.length) {
      setBubble(id, {
        html: '<div class="b-chip complaint">🚨 <span class="num">' + num + '번</span> 민원!' + (cqList.length > 1 ? ' ×' + cqList.length : '') + '</div>',
        pos: seatOrderPos(seat), p: 82, onTap: function () { seatTap(seat); }
      });
      continue;
    }
    // v5: 좌석 위에는 작은 '주문 대기 / 조리 중 / 서빙!' 칩만 깔끔하게 (자세한 주문표는 카운터 POS로!)
    if ((seat.state === 'ordering' || seat.state === 'waiting') && seat.order) {
      const o = seat.order;
      const ratio = o.patience / o.patienceMax;
      let cls = 'order', txt = '주문 대기';
      if (o.status === 'cooking') { cls = 'cook'; txt = '조리 중'; }
      else if (o.status === 'ready') { cls = 'ready'; txt = '서빙!'; }
      else if (o.status === 'carried') { cls = 'carried'; txt = '배달 중'; }
      if (ratio < 0.34 && o.status !== 'ready') cls += ' hot';
      setBubble(id, {
        html: '<div class="b-chip small ' + cls + '">' + o.item.icon + ' <span class="num">' + num + '번</span> ' + txt + '</div>',
        pos: seatOrderPos(seat), p: o.status === 'ready' ? 88 : (ratio < 0.34 ? 64 : 46),
        onTap: function () { seatTap(seat); }
      });
    } else if (seat.state === 'waiting' && !seat.order) {
      setBubble(id, null);
    } else if (seat.state === 'eating') {
      setBubble(id, { html: '<div class="b-float eat">😋</div><div class="b-tag dim">' + num + '번 ⏳' + seatRemainMin(c) + '분</div>', pos: seatOrderPos(seat), p: 38 });
    } else if (seat.state === 'seated') {
      setBubble(id, {
        html: '<div class="b-chip time">🎮 <span class="num">' + num + '번</span> · <span class="num">' + seatRemainMin(c) + '분</span> 남음</div>',
        pos: seatOrderPos(seat), p: 30, onTap: function () { seatTap(seat); }
      });
    } else if (seat.state === 'dirty') {
      setBubble(id, {
        html: '<div class="b-float dirty">🧹</div><div class="b-tag">' + num + '번 탭 청소!</div>',
        pos: [seat.x, 1.74, seat.z + 0.16], p: 52,
        onTap: function () { seatTap(seat); }
      });
    } else if (seat.state === 'entering' && c) {
      setBubble(id, { html: '<div class="b-tag dim">🚶 ' + num + '번 입장</div>', pos: [c.x, 1.66, c.z], p: 18 });
    } else {
      setBubble(id, null);
    }
  }
  // v6.0: 🚬 흡연실 빌런 버블 + 💨 먼지 뭉치 버블
  try {
    for (let si = 0; si < SmokeRoom.active.length; si++) {
      const sv = SmokeRoom.active[si];
      const sd = villainDefOf(sv.vil);
      const nid = 'smoke_' + sv.id;
      if (sv.quoteT > 0) setBubble(nid, { html: '<div class="b-say"><span class="bs-ico">' + sd.icon + '</span> “' + (sv.vil.quote || sd.quote) + '”</div><div class="b-tag hot">🚬 흡연실 ' + sd.short + '</div>', pos: [sv.x, 1.95, sv.z], p: 97, onTap: function () { smokeTap(); } });
      else setBubble(nid, { html: ringHtml(sd.icon, 'urgent') + '<div class="b-tag hot">🚬 흡연실 ' + sd.short + '</div>', pos: [sv.x, 1.9, sv.z], ring: clamp(sv.t / sv.dur, 0, 1), ringColor: '#ff4d5e', pulse: true, p: 96, onTap: function () { smokeTap(); } });
    }
    if (S.dust) for (let di = 0; di < S.dust.length; di++) {
      const dd = S.dust[di];
      setBubble('dust_' + dd.id, { html: '<div class="b-chip amber">🧹 <span class="num">먼지!</span> ' + (dd.taps > 0 ? '한 번 더!' : '청소!') + '</div>', pos: [dd.x, 0.62, dd.z], p: 50, onTap: (function (dd2) { return function () { dustTap(dd2); }; })(dd) });
    }
  } catch (e) {}
  // 문 앞 손님
  for (let gi = 0; gi < S.guests.length; gi++) {
    const g = S.guests[gi];
    const id = 'guest_' + g.id;
    if (g.state === 'waiting') {
      const ratio = g.patience / g.maxPatience;
      setBubble(id, {
        html: ringHtml('🪪') + '<div class="b-tag ' + (ratio < 0.3 ? 'hot' : 'night') + '">신분증 검사</div>',
        pos: [g.x, 1.82, g.z], ring: ratio, ringColor: ratio < 0.3 ? '#ff4d5e' : '#ff3ea5', pulse: ratio < 0.3, p: 82,
        onTap: function () { guestTap(g); }
      });
    } else if (g.state === 'passed') {
      // v6.0 (#15651): 가만히 서 있는 유령처럼 보이지 않게 — 남은 대기 시간 링 + 문구
      const pr = clamp(g.patience / Math.max(1, (S.cfg.passedPatience || 30)), 0, 1);
      setBubble(id, {
        html: ringHtml('🪑') + '<div class="b-tag ' + (pr < 0.3 ? 'hot' : 'amber') + '">' + (g.free ? '자유입장' : '통과') + ' · 빈자리 대기 ' + Math.ceil(g.patience) + '초</div>',
        pos: [g.x, 1.8, g.z], ring: pr, ringColor: pr < 0.3 ? '#ff4d5e' : '#ffd23f', pulse: pr < 0.3, p: 24,
        onTap: function () { guestTap(g); }
      });
    } else {
      setBubble(id, null);
    }
  }
  // 화구
  for (let bi = 0; bi < W.burners.length; bi++) {
    const b = W.burners[bi];
    const id = 'burner_' + b.idx;
    if (b.cooking) {
      const o = b.cooking;
      setBubble(id, {
        html: '<div class="b-bar"><i></i></div><div class="b-tag hot">' + o.item.icon + ' ' + o.seatId + '번 조리 ' + Math.round(clamp(o.progress, 0, 1) * 100) + '%</div>',
        pos: [b.x, 1.52, b.z + 0.22], bar: o.progress, p: 40
      });
    } else setBubble(id, null);
  }
  // 접시 트레이
  for (let i = 0; i < 3; i++) {
    const o = S.orders.find((x) => x.status === 'ready' && x.traySlot === i);
    if (o) {
      const tp = L.traySlots[i];
      setBubble('tray_' + i, {
        html: '<div class="b-chip green">' + o.item.icon + ' <span class="num">' + o.seatId + '번</span></div>',
        pos: [tp.x, 1.4, tp.z], p: 76, onTap: function () { trayTap(o.id); }
      });
    } else setBubble('tray_' + i, null);
  }
  // v5: 카운터 주문/민원 모니터(POS) 위 대기 칩 1개
  const pq = posQueue();
  if (pq.length) {
    const on = pq.filter(function (x) { return x.kind === 'order'; }).length;
    const cn = pq.length - on;
    setBubble('pos_q', {
      html: '<div class="b-chip pos">📋 <span class="num">' + pq.length + '</span>건' + (cn ? ' 🚨' + cn : '') + ' · 탭!</div>',
      pos: [L.monX - 0.2, 2.0, L.monOrderZ + 0.2], p: 74,
      onTap: function () { openPosDrawer(); }
    });
  } else setBubble('pos_q', null);
  // 알바가 든 쟁반 (v6.0: 🍽️ n/4 + 아이콘 나열)
  if (carryCount() > 0) {
    const arr = alba.carryTray;
    const icons = arr.map(function (o) { return o.item.icon; }).join(' ');
    const first = arr[0];
    setBubble('carry', {
      html: '<div class="b-chip green">🍽️ <span class="num">' + arr.length + '/' + CARRY_MAX + '</span> ' + icons + ' → ' + first.seatId + '번</div>',
      pos: [alba.x, 1.68, alba.z], p: 70, onTap: function () { seatTap(S.seats[first.seatId - 1]); }
    });
  } else setBubble('carry', null);
  // v6.0: HUD 쟁반 칩 갱신
  try { updateCarryHud(); } catch (e) {}
}

/* v6.0 (#15553): 🍽️ 쟁반 HUD 칩 — 🍽️ 2/4 + 담긴 아이콘 + 좌석 번호 (게임 화면 상단) */
let _carrySig = '';
function updateCarryHud() {
  const el = $('tray-hud'); if (!el) return;
  const arr = alba.carryTray || [];
  const show = S.mode === 'playing' && arr.length > 0;
  el.classList.toggle('hidden', !show);
  if (!show) { _carrySig = ''; return; }
  const sig = arr.map(function (o) { return o.id + ':' + (o.item ? o.item.id : '') + ':' + o.seatId; }).join(',');
  if (sig === _carrySig) return;
  _carrySig = sig;
  el.innerHTML = '<span class="th-ico">🍽️</span><b class="th-n">' + arr.length + '/' + CARRY_MAX + '</b>' +
    '<span class="th-items">' + arr.map(function (o) { return '<span class="th-it">' + (o.item ? o.item.icon : '🍽️') + '<small>' + o.seatId + '</small></span>'; }).join('') + '</span>';
}

/* =========================================================
   하루 시작 · 정산 · 타이틀
   ========================================================= */
function refreshViewBtn() {
  const btn = $('btn-view');
  if (!btn) return;
  const ico = btn.querySelector('.sb-ico'), tx = btn.querySelector('.sb-txt');
  if (ico) ico.textContent = cam.mode === 'overview' ? '🎯' : '🗺️';
  if (tx) tx.textContent = cam.mode === 'overview' ? '추적' : '전체';
  btn.classList.toggle('on', cam.mode === 'overview');
}
function startRun(day) {
  day = clamp(Math.round(day), 1, 999);
  store.set(K.DAY, day);
  S.day = day;
  const modeId = selectedModeId();
  S.gameMode = modeId;
  S.cfg = dayConfig(day, modeId);
  // v5: 지갑(보유 자금) · 고용 직원 복원 (다음 날도 출근!)
  S.hired = loadHired();
  S.pcBoost = !!S.hired.banner;
  if (S.pcBoost) S.cfg.pcRatePerHour = Math.round(TIME_SCALE.pcRatePerHour * 4 / 3);   // v6.0.5: ₩1,500 × 4/3 = 정확히 ₩2,000/h
  S.wallet = Wallet.get(); _posWalletShown = -1;
  S.time = 0;
  S.mentalMax = S.cfg.mentalMax;
  if (S.cfg.isEndless && S._endlessCarry && isFinite(S._endlessCarry.mental)) {
    // ♾️ 무한 모드: 하루가 바뀌어도 멘탈(❤️)은 이어진다 — 0이 되는 순간 게임 오버!
    S.mental = clamp(Math.round(S._endlessCarry.mental), 1, S.mentalMax);
  } else {
    S.mental = S.mentalMax;
  }
  S._endlessCarry = null;
  S.tips = 0; S.combo = 0; S.maxCombo = 0;
  S.stats = freshStats();
  S.stressT = 0; S.stressNeed = rnd(18, 22); S.unhappyN = 0;   // v6.0.2 (#15931): 멘탈 압박 타이머·불만 누적 초기화
  S.orderSeq = 0; S.guestSeq = 0; S.custSeq = 0;
  S.orders = []; S.guests = []; S.leavers = []; S.angries = 0;
  S.villainBag = []; S.kidPenetrationMax = 0;
  _wdT = 0;
  // v6.0: 💨 먼지 · ⚡ 부스터 · 🚬 흡연실 · 🍿 스낵 초기화
  S.dust = []; S.boostT = 0; S.boostFxT = 0; Dust.timer = rnd(16, 24); Dust.seq = 0;
  SmokeRoom.nextT = rnd(35, 55);
  try { Snack.active = false; Snack.order = null; Snack.phase = 'idle'; if (snackModalEl) snackModalEl.classList.add('hidden'); } catch (e) {}
  try { clearSmokeRoomRuntime(); } catch (e) {}
  S.endReason = ''; S.result = null;
  S.night = false; S.tenPMDone = false; S.idContext = 'door';
  S.zone = null;   // v5.6: 타임존 초기화 (첫 updateHudFrame에서 배지·조명 세팅)
  S.complaints = []; S.complainSeq = 0; S.posNewT = 0;
  try { closeVillainModal(false); } catch (e) {}
  try { if (vilModalEl) vilModalEl.classList.add('hidden'); } catch (e) {}
  S.mode = 'playing'; S.modal = null;
  try { if (typeof PCBANG !== 'undefined' && PCBANG.hideOverlays) PCBANG.hideOverlays(); } catch (e) {}   // v5.6: 오버레이 정리
  Unlock.load(); applyAllSeatLocks();
  clearAllEntities();
  spawnHiredStaff();
  try { spawnSmokeSmoker(); SmokeRoom.nextT = rnd(35, 55); } catch (e) {}   // v6.0: 🚬 흡연실 상시 흡연 손님 + 발생 타이머 (v6.0.2 35~55초)
  if (W.cutSign) W.cutSign.visible = false;
  const bn = $('curfew-banner'); if (bn) { bn.classList.add('hidden'); bn.classList.remove('out'); }
  cam.mode = 'follow'; cam.manual = false;
  cam.dist = cam.followDist;
  cam.tx = clamp(alba.x * 0.9, -5.2, 5.2);
  cam.tz = clamp(alba.z - 1.6, -8.2, 8.6);
  refreshViewBtn();
  updateCamera();
  S.guestTimer = 1.1;
  S.angryTimer = S.cfg.angryFirst * zoneGap('angryGap');
  try { Cook.active = false; Cook.order = null; Cook.phase = 'idle'; Cook.hold = false; Cook.wait = null; if (cookModalEl) cookModalEl.classList.add('hidden'); } catch (e) {}
  $('title-screen').classList.add('hidden');
  $('settle-modal').classList.add('hidden');
  $('id-modal').classList.add('hidden');
  { const gm = $('guide-modal'); if (gm) gm.classList.add('hidden'); }
  { const hc = $('home-confirm'); if (hc) hc.classList.add('hidden'); }
  { const gs = $('guest-start-modal'); if (gs) gs.classList.add('hidden'); }
  hudEl.classList.remove('hidden');
  controlsEl.classList.remove('hidden');
  if (sideBtnsEl) sideBtnsEl.classList.remove('hidden');
  closePosDrawer();
  if (shopModalEl) shopModalEl.classList.add('hidden');
  { const pb = $('pos-bar'); if (pb) pb.classList.remove('hidden'); }
  applyJoyUi();   // v5.1: 조이스틱 ON일 때만 #joy 표시 (OFF면 탭 전용)
  updateShiftScaleLabel();
  updatePosUi();
  lastHeartsKey = ''; lastClock = ''; lastTimeTxt = ''; lastPhaseTxt = ''; lastClockNight = null;
  updateHeartsHud(false);
  updateMoneyHud();
  updateComboHud();
  try { refreshUseBar(); } catch (e) {}
  try { updateCarryHud(); } catch (e) {}
  updateHudFrame();
  updateDayHud();
  hideActionBtn();
  Sound.unlock();
  Sound.doorBell();
  const gmin = gameMinutesAt(S.cfg.shiftLen);
  if (S.cfg.isEndless) toast('♾️ 무한 모드 ' + S.day + '일차 출근! ❤️' + S.mental + '/' + S.mentalMax + ' · 24:00까지 버티면 🌙 버틴 일수 +1 (' + fmtClockMin(gmin) + ' 퇴근)', 'gold', 2600);
  else if (S.cfg.isKid) toast('🧒 잼민이 모드 ' + S.day + '일차 출근! 13:00 하교 러시 — 잼민이 100% · 잼민이 빌런 6종 폭주! (' + fmtClockMin(gmin) + ' 퇴근)', 'gold', 2800);
  else if (S.cfg.isFull) toast('☀️ 종일 알바 ' + S.day + '일차 출근! 07:00 아침 타임 → 13:00 잼민이 → 16:00 평범 → 21:00 성인 민폐 → ' + fmtClockMin(gmin) + ' 퇴근', 'gold', 2800);
  else toast(S.day + '일차 출근! ' + fmtClockMin(S.cfg.startMin) + ' 자유입장 → 22:00 신분증 컷 (' + fmtClockMin(gmin) + ' 퇴근)', 'gold', 2200);
}

function enterDemoScene() {
  clearAllEntities();
  // v5.5: 데모 손님도 해금된 좌석에만 (기본 A열 1~5번 → 최대 9석까지 골고루)
  const openIdx = [];
  for (let i = 0; i < W.seats.length; i++) if (Unlock.isOpen(W.seats[i].id)) openIdx.push(i);
  const fill = [];
  if (openIdx.length) {
    const stepN = Math.max(1, Math.floor(openIdx.length / 9));
    for (let k = 0; k < openIdx.length && fill.length < 9; k += stepN) fill.push(openIdx[k]);
  }
  for (let k = 0; k < fill.length; k++) {
    const seat = W.seats[fill[k]];
    if (!seat) continue;
    const data = makeGuestData({ adultRate: 1, minorRate: 0 });
    const group = buildChar(data.look, data.lookOpts || {});
    scene.add(group);
    const cust = {
      seat, look: data.look, data, group, refs: group.userData.refs, state: 'demo',
      x: seat.x, z: seat.z, yaw: Math.PI, phase: rnd(0, 6), bobT: rnd(0, 6), angry: null, angryT: null, path: [], stayT: 0, check: null
    };
    poseSeated(cust, seat);
    seat.customer = cust;
    seat.state = 'seated';
  }
  if (W.burners[0]) W.burners[0].demoSteam = true;
  alba.x = -2.2; alba.z = 6.4; alba.yaw = 0.75;
  alba.group.position.set(alba.x, 0, alba.z);
  alba.group.rotation.y = alba.yaw;
  alba.carryTray = [];
  alba.carry = null;
}
function updateDemo(dt) {
  for (let i = 0; i < W.seats.length; i++) {
    const seat = W.seats[i];
    const c = seat.customer;
    if (!c || c.state !== 'demo') continue;
    c.bobT += dt;
    const refs = c.refs;
    refs.armL.rotation.x = -0.55 + Math.sin(c.bobT * 3.2 + i) * 0.1;
    refs.armR.rotation.x = -0.55 + Math.sin(c.bobT * 4.1 + i * 2) * 0.14;
    c.group.position.y = SEAT_Y + Math.sin(c.bobT * 2.1) * 0.014;
    c.group.position.x = seat.x;
  }
  // 알바 대기 모션
  const refs = alba.refs;
  alba.walkT += dt * 1.5;
  refs.armL.rotation.x = -0.05 + Math.sin(alba.walkT) * 0.05;
  refs.armR.rotation.x = 0.05 + Math.sin(alba.walkT * 1.3) * 0.05;
  alba.group.position.y = Math.sin(alba.walkT * 1.6) * 0.012;
}

function goTitle() {
  try { closeVillainModal(false); } catch (e) {}
  try { if (typeof PCBANG !== 'undefined' && PCBANG.hideOverlays) PCBANG.hideOverlays(); } catch (e) {}   // v5.6: 로그인/프로필/랭킹 오버레이 정리
  clearAllEntities();
  S.mode = 'title';
  S.modal = null;
  S.night = false;
  S.zone = null;
  try { resetZoneMood(); } catch (e) {}
  S.orders = []; S.guests = []; S.leavers = []; S.angries = 0;
  S.villainBag = [];
  S.dust = []; S.boostT = 0;
  try { Snack.active = false; Snack.order = null; Snack.phase = 'idle'; if (snackModalEl) snackModalEl.classList.add('hidden'); } catch (e) {}
  try { refreshUseBar(); } catch (e) {}
  Unlock.load(); applyAllSeatLocks();
  { const vm = $('villain-modal'); if (vm) vm.classList.add('hidden'); }
  { const rm = $('reset-confirm'); if (rm) rm.classList.add('hidden'); }
  if (W.cutSign) W.cutSign.visible = false;
  try { Cook.active = false; Cook.order = null; Cook.phase = 'idle'; Cook.hold = false; Cook.wait = null; if (cookModalEl) cookModalEl.classList.add('hidden'); } catch (e) {}
  $('id-modal').classList.add('hidden');
  $('settle-modal').classList.add('hidden');
  { const gm = $('guide-modal'); if (gm) gm.classList.add('hidden'); }
  { const hc = $('home-confirm'); if (hc) hc.classList.add('hidden'); }
  { const gs = $('guest-start-modal'); if (gs) gs.classList.add('hidden'); }
  guestStartCb = null;
  $('title-screen').classList.remove('hidden');
  hudEl.classList.add('hidden');
  controlsEl.classList.add('hidden');
  if (sideBtnsEl) sideBtnsEl.classList.add('hidden');
  hideActionBtn();
  closePosDrawer();
  if (shopModalEl) { shopModalEl.classList.add('hidden'); }
  { const pb = $('pos-bar'); if (pb) pb.classList.add('hidden'); }
  applyJoyUi();
  enterDemoScene();
  cam.tx = 0; cam.tz = cam.ovTz; cam.dist = cam.ovDist;
  updateCamera();
  refreshTitleStats();
}
/* ---- v5.6: 홈 모드 선택 UI (🌙 야간 5분 / ☀️ 종일 15분 / ♾️ 무한) ---- */
const ModeUI = {
  ids: ['night', 'fullday', 'endless', 'kidmode'],
  sync: function () {
    const id = selectedModeId();
    const M = GAME_MODES[id];
    this.ids.forEach(function (k) {
      const b = $('mode-' + k);
      if (b) { b.classList.toggle('on', k === id); b.setAttribute('aria-pressed', k === id ? 'true' : 'false'); }
    });
    const d = $('mode-desc');
    if (d) d.textContent = M.icon + ' ' + M.name + ' — ' + M.title;
  },
  select: function (id) {
    if (S.mode !== 'title') return;
    if (S.modal && ['auth', 'profile', 'rank'].indexOf(S.modal) < 0) return;
    const M = setSelectedMode(id);
    try { Sound.unlock(); Sound.ui(); } catch (e) {}
    this.sync();
    try { toast(M.icon + ' ' + M.name + ' (' + M.badge + ') 선택 — ' + M.title, 'gold', 2000); } catch (e) {}
  }
};
function refreshTitleStats() {
  const bestPay = store.getNum(K.BEST_PAY, 0);  const bestDay = store.getNum(K.BEST_DAY, 0);
  $('t-best-pay').textContent = fmtWon(bestPay);
  $('t-best-day').textContent = bestDay + '일차';
  $('t-total').textContent = fmtWon(Wallet.get());
  // v5.3: 고용 직원 수 (업그레이드 제외)
  const h = loadHired();
  let hiredN = 0;
  SHOP.forEach(function (d) { if (d.role !== 'upgrade' && h[d.id]) hiredN++; });
  const th = $('t-hired'); if (th) th.textContent = hiredN + '명';
  S.day = clamp(Math.round(store.getNum(K.DAY, 1)), 1, 999);
  $('t-day').textContent = S.day + '일차';
  $('btn-reset-day').classList.toggle('hidden', S.day <= 1);
  refreshMuteIcon();
  applyJoyUi();
  try { ModeUI.sync(); } catch (e) {}
}
/* ---- v5.3: 홈 메뉴 — 게임 방법 카드 · 홈 복귀 확인 ---- */
function openGuide() {
  const m = $('guide-modal'); if (!m) return;
  S.modal = 'guide';
  m.classList.remove('hidden');
  try { Sound.ui(); } catch (e) {}
}
function closeGuide() {
  const m = $('guide-modal'); if (m) m.classList.add('hidden');
  if (S.modal === 'guide') S.modal = null;
  try { Sound.ui(); } catch (e) {}
}
function openHomeConfirm() {
  if (S.mode !== 'playing' || S.modal) return;
  S.modal = 'home';
  const m = $('home-confirm'); if (m) m.classList.remove('hidden');
  joyReset();
  try { Sound.ui(); } catch (e) {}
}
function closeHomeConfirm() {
  const m = $('home-confirm'); if (m) m.classList.add('hidden');
  if (S.modal === 'home') S.modal = null;
  try { Sound.ui(); } catch (e) {}
}

function endShift(reason) {
  if (S.mode !== 'playing') return;
  toastRoot.innerHTML = '';
  S.endReason = reason;
  S.mode = 'settle';
  S.modal = 'settle';
  try { refreshUseBar(); } catch (e) {}
  albaCancel();
  alba.calmSeatId = null;
  try { closeVillainModal(false); } catch (e) {}
  try { if (vilModalEl) vilModalEl.classList.add('hidden'); } catch (e) {}
  hideActionBtn();
  closePosDrawer();
  { const pb = $('pos-bar'); if (pb) pb.classList.add('hidden'); }
  applyJoyUi();
  if (reason === 'fired') Sound.horn(); else Sound.fanfare();
  const cfg = S.cfg;
  const worked = Math.min(S.time, cfg.shiftLen);
  // v5.6: 모드별 게임 근무시간(시간 단위) — 야간 60초=1시간 · 종일 ≈52.94초=1시간
  const gameHours = worked / cfg.secPerGameHour;
  const base = Math.round(MIN_WAGE_2027 * gameHours);   // v6.0: 2027년 공식 최저시급 10,700원/시간
  const nightBonusVal = S.stats.nightBonus || 0;
  const tipsTotal = S.stats.tips + S.stats.comboBonus;
  const pcRev = Math.round(S.stats.pcRev);
  const checks = S.stats.idChecks, correct = S.stats.idCorrect;
  const acc = checks ? correct / checks : null;
  const idBonus = acc === null ? 0 : Math.round(acc * 2000 / 10) * 10;
  const calmBonus = S.stats.calmed * 2000 + (S.stats.sneakCaught || 0) * (SNEAK_KID_BONUS - 2000) + (S.stats.smokeMinor || 0) * 1000;   // v6.0: 🥷 몰래 잼민이 +₩3,000 · 흡연실 미성년 적발 +₩3,000
  const cleanBonus = S.stats.cleaned * 200;
  const dustBonus = S.stats.dustBonus || 0;   // v6.0: 💨 먼지 청소 수당 (건당 +₩1,000)
  const nightPenalty = S.stats.checkMissed * 300;
  const gross = base + tipsTotal + pcRev + nightBonusVal + idBonus + calmBonus + cleanBonus + dustBonus;
  // v5.6: 재료 원가 = 식음료 판매액(라면·음료 등 모든 메뉴)의 20% — 일일 마감 때 자동 차감!
  const foodRev = Math.max(0, Math.round(S.stats.foodRev || 0));
  const foodCost = Math.round(foodRev * 0.20);
  // v6.0.3: 직원 일급(매일 차감) 시스템 제거 — 직원은 채용비 1회만 내면 평생 근무(정산 때 일급 차감 없음)!
  // v6.0.2 (#15865): 음식이 늦어 환불한 금액도 일일 마감에서 차감 (멘탈 하트 차감 없음)
  const refundTotal = Math.max(0, Math.round(S.stats.refunds || 0));
  const refundCount = S.stats.refundCount || 0;
  const deduction = foodCost + refundTotal;
  const total = Math.max(0, gross - deduction);   // 최종 마감 금액(순수령액) = 총수입 - 재료 원가 20% - 음식 환불 (최저 ₩0 하한)
  // v5: 오늘 수령액을 누적 지갑에 적립 (상점에서 직원 고용!)
  const prevWallet = Wallet.get();
  const walletNow = Wallet.add(total);
  S.wallet = walletNow;
  const hourly = gameHours > 0.001 ? Math.round(total / gameHours / 100) * 100 : 0;
  const perf = S.stats.served * 12 + correct * 8 - S.stats.idWrong * 9 + S.stats.calmed * 12 + S.stats.cleaned * 3 + (reason === 'done' ? 15 : 0) + S.mental * 6 - S.stats.orderLost * 4 + S.stats.nightCut * 10 + S.stats.nightPass * 3 - S.stats.checkMissed * 6;
  let stars = perf >= 130 ? 5 : perf >= 95 ? 4 : perf >= 65 ? 3 : perf >= 35 ? 2 : 1;
  if (reason === 'fired') stars = Math.min(stars, 2);
  if (reason === 'early') stars = Math.min(stars, 4);

  const prevBestPay = store.getNum(K.BEST_PAY, 0);
  const prevBestDay = store.getNum(K.BEST_DAY, 0);
  const prevTotal = store.getNum(K.TOTAL_PAY, 0);
  const isNew = total > prevBestPay && total > 0;
  store.set(K.BEST_PAY, Math.max(prevBestPay, total));
  if (reason === 'done') store.set(K.BEST_DAY, Math.max(prevBestDay, S.day));
  store.set(K.TOTAL_PAY, prevTotal + total);

  S.result = { base, tipsTotal, pcRev, idBonus, calmBonus, cleanBonus, dustBonus, nightBonus: nightBonusVal, nightPenalty, gross: gross, foodRev: foodRev, foodCost: foodCost, refunds: refundTotal, refundCount: refundCount, wage: 0, wages: [], wageShort: false, short: false, total: total, hourly: hourly, stars: stars, perf: perf, isNew: isNew, worked: worked, acc: acc, wallet: walletNow, prevWallet: prevWallet };

  function row(label, sub, val, cls) {
    return '<div class="receipt-line' + (cls ? ' ' + cls : '') + '"><span class="lbl">' + label + '<small>' + sub + '</small></span><span class="val">' + val + '</span></div>';
  }
  const gEnd = fmtClockMin(gameMinutesAt(worked));
  let lines = '';
  lines += row('기본 시급', Math.round(worked) + '초 근무 = 게임 ' + gameHours.toFixed(2) + '시간 (' + fmtClockMin(cfg.startMin) + '~' + gEnd + ') · ' + MIN_WAGE_NOTE + ' (시급 ₩10,700)', fmtWon(base));
  lines += row('좌석 이용 수익', 'PC 이용료 1시간 ₩' + Math.round(cfg.pcRatePerHour).toLocaleString('en-US') + '/h' + (S.pcBoost ? ' (📣 배너 +33%)' : '') + ' · 손님 이용 ' + Math.round(S.stats.seatSec / cfg.secPerGameMin) + '분(게임) · 이용시간 스케일 ' + cfg.scaleLabel, '+' + fmtWon(pcRev));
  lines += row('서빙 팁', S.stats.served + '건 · 콤보 ' + fmtWon(S.stats.comboBonus) + (S.stats.cookBonus ? ' · 조리보너스 ' + fmtWon(S.stats.cookBonus) : '') + (S.stats.extraOrders ? ' · 추가주문 ' + S.stats.extraOrders : ''), '+' + fmtWon(tipsTotal));
  lines += row('야간 신분증 보너스', '22:00 방송 후 통과 ' + S.stats.nightPass + ' · 퇴실컷 ' + S.stats.nightCut + ' · 자진퇴실 ' + (S.stats.leftEarly || 0) + (S.stats.checkMissed ? ' · 방치 ' + S.stats.checkMissed + ' (-' + fmtWon(nightPenalty) + ')' : ''), '+' + fmtWon(nightBonusVal));
  lines += row('신분증 정확도', checks ? '정확 ' + correct + '/' + checks + ' · ' + Math.round(acc * 100) + '%' + (S.stats.idWrong ? ' (오답 ' + S.stats.idWrong + ')' : '') : '검사 없음', '+' + fmtWon(idBonus));
  lines += row('진상 진정 보너스', S.stats.calmed + '건' + (S.stats.sneakCaught ? ' (🥷 몰래 잼민이 단속 ' + S.stats.sneakCaught + '건 · 건당 +₩3,000)' : '') + (S.stats.smokeCalmed ? ' · 🚬 흡연실 대응 ' + S.stats.smokeCalmed + '건' + (S.stats.smokeMinor ? ' (미성년 적발 ' + S.stats.smokeMinor + '건)' : '') : '') + (S.stats.calmMissed ? ' · 놓침 ' + S.stats.calmMissed + '건' : ''), '+' + fmtWon(calmBonus));
  lines += row('청소 수당', S.stats.cleaned + '건' + ((S.stats.dustCleaned || 0) ? ' · 💨 먼지 청소 ' + S.stats.dustCleaned + '건 (+₩1,000/건' + (S.stats.staffDust ? ' · 청소알바 ' + S.stats.staffDust + '건' : '') + ')' : ''), '+' + fmtWon(cleanBonus + dustBonus));
  if (S.stats.complaints || S.stats.complaintTip || S.stats.complaintMissed) {
    lines += row('민원 해결 수당', '해결 ' + (S.stats.complaints || 0) + '건' + ((S.stats.complaintMissed || 0) ? ' · 방치 ' + S.stats.complaintMissed + '건(멘탈 -)' : '') + ' · 민원 3건마다 멘탈 +1', '+' + fmtWon(S.stats.complaintTip || 0));
  }
  if (S.stats.staffCooks || S.stats.staffServed || S.stats.staffCleaned || S.stats.mgrChecks || S.stats.secCalmed || S.stats.techFixed || S.stats.cashierServed) {
    lines += row('직원 근무 실적', '조리알바 ' + (S.stats.staffCooks || 0) + '건 · 청소알바 청소 ' + (S.stats.staffCleaned || 0) + '·서빙 ' + (S.stats.staffServed || 0) + '건 · 매니저 검사 ' + (S.stats.mgrChecks || 0) + '건' + ((S.stats.secCalmed || 0) ? ' · 보안알바 진압 ' + S.stats.secCalmed + '건' : '') + ((S.stats.techFixed || 0) ? ' · 수리기사 수리 ' + S.stats.techFixed + '건' : '') + ((S.stats.cashierServed || 0) ? ' · 캐셔 서빙 ' + S.stats.cashierServed + '건' : ''), '고용 완료');
  }
  // v6.0.3: 차감 내역 — 재료 원가 20% · 음식 환불 (빨간 마이너스 금액으로 한눈에! 직원 일급 차감은 제거)
  lines += row('재료 원가 (라면·음료 -20%)', '식음료 판매 ' + fmtWon(foodRev) + ' × 20% · 라면·짜파게티·치킨마요·소떡소떡·음료 등 모든 메뉴 판매액 기준', '-' + fmtWon(foodCost), 'minus');
  if (refundTotal > 0) {
    lines += row('음식 환불', '음식이 늦어 손님에게 메뉴값 환불 ' + refundCount + '건 · 화나서 나간 손님 0명(멘탈 하트 차감 없음!)', '-' + fmtWon(refundTotal), 'minus');
  }
  lines += row('보유 자금(지갑)', '지난 지갑 ' + fmtWon(prevWallet) + ' + 오늘 수령액(재료 원가·음식 환불 차감 후) → 상점에서 직원 고용!', '💰 ' + fmtWon(walletNow));
  if (cfg.isEndless && reason === 'fired') {
    lines += row('♾️ 무한 모드 최종 기록', '도달 ' + S.day + '일차에서 멘탈 0 · 이번 판 ' + fmtWon(total) + ' · 누적 지갑 ' + fmtWon(walletNow), '🌙 ' + S.day + '일차');
  }
  $('receipt-lines').innerHTML = lines;
  const modeTag = cfg.isEndless ? ('♾️ 무한 모드' + (reason === 'fired' ? ' 최종 정산' : (reason === 'done' ? ' 일일 정산' : ' 조기 정산'))) : (cfg.isKid ? '🧒 잼민이 모드' : (cfg.isFull ? '☀️ 종일 알바' : '🌙 야간 알바'));
  $('receipt-day').textContent = modeTag + ' DAY ' + S.day + ' · 교대 ' + cfg.shiftLen + '초 = 게임 ' + fmtClockMin(cfg.startMin) + '~' + fmtClockMin(gameMinutesAt(cfg.shiftLen)) + ' (' + cfg.scaleLabel + ') · 최고 콤보 ' + S.maxCombo;
  $('receipt-total').textContent = fmtWon(total);
  $('receipt-hourly').textContent = '환산 시급 ' + fmtWon(hourly) + ' / 게임 1시간 기준';
  let starsHtml = '';
  for (let i = 0; i < 5; i++) starsHtml += '<span' + (i < stars ? '' : ' class="off"') + '>★</span>';
  $('receipt-stars').innerHTML = starsHtml;
  const comments = {
    5: '사장님: “오늘 바로 정규직 각!”',
    4: '사장님: “완벽에 가까운 알바였어!”',
    3: '사장님: “쓸만한 알바다. 내일도 나와.”',
    2: '사장님: “...내일도 나오겠지?”',
    1: '사장님: “너 내일 안 나오지?”'
  };
  $('receipt-comment').textContent = reason === 'fired' ? '사장님: “오늘은 여기까지! 멘탈 관리도 알바 실력이야.”' : (reason === 'early' ? '사장님: “조기 정산 완료! 오늘은 여기까지.”' : comments[stars]);

  // 신기록 배지 / 쫓겨남 도장
  const receipt = $('receipt');
  const oldNew = receipt.querySelector('.receipt-new');
  if (oldNew) oldNew.remove();
  const oldFired = receipt.querySelector('.receipt-fired');
  if (oldFired) oldFired.remove();
  if (isNew) {
    const b = document.createElement('div'); b.className = 'receipt-new'; b.textContent = '신기록!'; receipt.appendChild(b);
  }
  if (reason === 'fired') {
    const f = document.createElement('div'); f.className = 'receipt-fired'; f.textContent = (cfg.isEndless ? '💀 멘탈 0 · 게임 오버' : '오늘은 여기까지'); receipt.appendChild(f);
  }
  // v5.6: 모드별 정산 버튼 — 무한 모드는 하루 끝마다 '다음 날 계속하기', 멘탈 0 게임 오버면 최종 정산(다음날·재도전 숨김)
  {
    const nb = $('btn-nextday'), rb = $('btn-retry');
    const endless = !!cfg.isEndless;
    const gameOver = endless && reason === 'fired';
    if (rb) rb.classList.toggle('hidden', endless);
    if (nb) {
      nb.classList.toggle('hidden', gameOver);
      nb.textContent = (endless && reason === 'done') ? '다음 날 계속하기 →' : '다음 날 출근! →';
    }
  }
  $('settle-modal').classList.remove('hidden');
  if (cfg.isEndless && reason === 'done') { try { toast('🎉 ' + S.day + '일차 무사 퇴근! 🌙 버틴 일수 +1 — 다음 날도 계속!', 'gold', 2300); } catch (e) {} }
  if (cfg.isEndless && reason === 'fired') { try { toast('💀 무한 모드 종료! ' + S.day + '일차에서 멘탈 0 — 최종 정산이 랭킹에 올라갔어요!', 'bad', 2600); } catch (e) {} }
}

/* =========================================================
   v5.2: 🛠️ 직접 수리 미니게임 (민원 5종 — 모달 동안 월드 시간·인내심 정지)
   - lag   : 전원 버튼 꾹 눌러 끄기 → 다시 켜기 → 부팅 진행 바 완료
   - gear  : 불량 마우스·키보드 탭해서 분리 → 새 부품 꽂기 → 딸깍! 테스트
   - air   : −/+ 로 적정 온도 구간(22~24°C)에 맞추기 → 바람 켜기
   - noise : 움직이는 바늘이 초록 존에 들어오면 '주의 주기!' 2번
   - etc   : 영수증 3연타로 빼기 / 휴지 리필 3번 / 카드 단말기 꾹 재인식
   ========================================================= */
const repModalEl = $('repair-modal');
const Rep = {
  active: false, done: false, seat: null, comp: null, type: null, sub: null, mistakes: 0,
  phase: '', p: 0, hold: false, bootP: 0, temp: 20, tgtLo: 22, tgtHi: 24, lo: 16, hi: 30,
  needle: 0, ndir: 1, zc: 0.5, zhw: 0.15, need: 2, hits: 0, pull: 0, det: {}, plug: {},
  steps: [], stepIdx: 0, tapAt: 0, timer: null, _bootSnd: -1
};
function repTitle(comp) {
  if (!comp) return '직접 수리';
  if (comp.type === 'lag') return '컴퓨터 렉 · 재부팅';
  if (comp.type === 'gear') return '마우스·키보드 교체';
  if (comp.type === 'air') return '에어컨 온도 조절';
  if (comp.type === 'noise') return '옆자리 소음 주의';
  return comp.label || '비품·충전 조치';
}
function repSetSteps(steps) { Rep.steps = steps || []; Rep.stepIdx = 0; repRenderSteps(); }
function repRenderSteps() {
  const el = $('rep-steps'); if (!el) return;
  let h = '';
  for (let i = 0; i < Rep.steps.length; i++) {
    const cls = i < Rep.stepIdx ? 'done' : (i === Rep.stepIdx ? 'on' : '');
    h += '<span class="rep-step ' + cls + '">' + (i < Rep.stepIdx ? '✔ ' : (i + 1) + '. ') + Rep.steps[i] + '</span>';
  }
  el.innerHTML = h;
}
function repStep(n) { if (n > Rep.stepIdx) { Rep.stepIdx = Math.min(n, Rep.steps.length); repRenderSteps(); } }
function repHint(txt) { const el = $('rep-hint'); if (el) el.textContent = txt; }
function repStage(html) { const el = $('rep-stage'); if (el) el.innerHTML = html; }
function repGauge(pct) { const f = $('rp-gauge-fill'); if (f) f.style.width = clamp(pct, 0, 100).toFixed(1) + '%'; }

function openRepairModal(seat, comp) {
  if (S.mode !== 'playing' || S.modal) return;
  if (!comp || comp.status !== 'queued') { toast('✅ 이미 해결된 민원이에요!', '', 900); return; }
  if (seat && seat.customer && (seat.customer.angry || seat.customer.villain)) { toast('💢 먼저 손님을 진정시켜야 해요!', 'bad', 1100); return; }
  try { closePosDrawer(); } catch (e) {}
  try { toastRoot.innerHTML = ''; } catch (e) {}
  try { Sound.unlock(); Sound.ui(); } catch (e) {}
  if (Rep.timer) { clearTimeout(Rep.timer); Rep.timer = null; }
  Rep.active = true; Rep.done = false; Rep.seat = seat; Rep.comp = comp; Rep.type = comp.type; Rep.sub = null;
  Rep.mistakes = 0; Rep.hold = false; Rep.pull = 0; Rep.tapAt = 0; Rep._bootSnd = -1;
  S.modal = 'repair';
  S.repairPick = 0;
  if (Rep.type === 'lag') repSetupLag();
  else if (Rep.type === 'gear') repSetupGear();
  else if (Rep.type === 'air') repSetupAir();
  else if (Rep.type === 'noise') repSetupNoise();
  else repSetupEtc();
  const res = $('rep-result'); if (res) res.classList.add('hidden');
  const ic = $('rep-icon'); if (ic) ic.textContent = comp.icon || '🛠️';
  const nm = $('rep-name'); if (nm) nm.textContent = repTitle(comp);
  const st = $('rep-seat'); if (st) st.textContent = seat.id + '번석';
  if (repModalEl) repModalEl.classList.remove('hidden');
}
function repClose(abort) {
  if (Rep.timer) { clearTimeout(Rep.timer); Rep.timer = null; }
  try { if (repModalEl) repModalEl.classList.add('hidden'); } catch (e) {}
  const was = Rep.active, wasDone = Rep.done;
  Rep.active = false; Rep.done = false; Rep.hold = false;
  if (S.modal === 'repair') S.modal = null;
  if (abort && was && !wasDone) { try { toast('🛠️ 수리 중단 — 민원은 그대로 남아 있어요!', '', 1200); } catch (e) {} }
  Rep.seat = null; Rep.comp = null; Rep.type = null; Rep.sub = null;
}
function repSuccess() {
  if (!Rep.active || Rep.done) return;
  Rep.done = true; Rep.hold = false;
  const clean = Rep.mistakes === 0;
  const comp = Rep.comp;
  try { Sound.fanfare(); } catch (e) {}
  const res = $('rep-result');
  const st = $('rep-stamp'), sb = $('rep-rsub');
  if (st) st.textContent = clean ? '완벽 수리!' : '수리 완료!';
  if (sb) sb.textContent = (clean ? '⭐ 무실수 보너스 +₩300 · ' : '') + '🔥 콤보 +1 · 보너스 팁!';
  if (res) res.classList.remove('hidden');
  Rep.timer = setTimeout(function () {
    Rep.timer = null;
    if (!Rep.active || !comp) return;
    const cid = comp.id, seatId = comp.seatId;
    const ok = resolveComplaint(cid, null, { player: true, clean: clean });
    repClose(false);
    if (ok) { try { Sound.coin(); } catch (e) {} }
    void seatId;
  }, 820);
}

/* ---- ① 컴퓨터 렉 / 재부팅: 전원 꾹 끄기 → 다시 켜기 → 부팅 완료 ---- */
function repSetupLag() {
  Rep.phase = 'hold'; Rep.p = 0; Rep.bootP = 0; Rep.hold = false; Rep.holdStart = 0; Rep.bootStart = 0;
  repSetSteps(['전원 꾹 눌러 끄기', '다시 전원 켜기', '부팅 완료']);
  repStage(
    '<div class="rp-pc">' +
      '<div class="rp-pc-case">' +
        '<div class="rp-pc-screen" id="rp-screen">🌀 렉 걸림...</div>' +
        '<div class="rp-pc-tower">' +
          '<button class="rp-power" id="rp-power" type="button" aria-label="전원 버튼"><span>⏻</span></button>' +
          '<div class="rp-power-lab">전원</div>' +
        '</div>' +
      '</div>' +
      '<div class="rp-gauge"><i id="rp-gauge-fill"></i></div>' +
      '<div class="rp-pct" id="rp-pct">⏻ 전원 버튼을 1.2초 꾹!</div>' +
    '</div>'
  );
  repGauge(0);
  repHint('컴퓨터가 렉에 걸렸다! 전원 버튼을 1.2초 꾹 눌러서 끄자!');
  const btn = $('rp-power');
  if (btn) btn.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Rep.active || Rep.done) return;
    try { Sound.unlock(); } catch (er) {}
    if (Rep.phase === 'hold') { Rep.hold = true; Rep.holdStart = performance.now(); btn.classList.add('on'); try { Sound.ui(); } catch (er) {} }
    else if (Rep.phase === 'off') {
      Rep.phase = 'boot'; Rep.bootP = 0; Rep.p = 0; Rep.bootStart = performance.now();
      try { Sound.ui(); } catch (er) {}
      const sc = $('rp-screen'); if (sc) { sc.classList.remove('off'); sc.textContent = '💻 부팅 중...'; }
      repHint('부팅 중... 조금만 기다려!'); repStep(2);
    }
  }, { passive: false });
}

/* ---- ② 마우스·키보드 교체: 뽑기 → 꽂기 → 딸깍! 테스트 ---- */
function repSetupGear() {
  Rep.phase = 'gear'; Rep.det = {}; Rep.plug = {};
  repSetSteps(['불량 부품 탭해서 뽑기', '새 부품 꽂기', '딸깍! 테스트']);
  repStage(
    '<div class="rp-gear">' +
      '<div class="rp-slots">' +
        '<button class="rp-slot" type="button" data-slot="mouse"><span class="rp-slot-ico" id="rp-slot-mouse">🖱️</span><span class="rp-slot-lab" id="rp-lab-mouse">불량 마우스 (탭!)</span></button>' +
        '<button class="rp-slot" type="button" data-slot="kb"><span class="rp-slot-ico" id="rp-slot-kb">⌨️</span><span class="rp-slot-lab" id="rp-lab-kb">불량 키보드 (탭!)</span></button>' +
      '</div>' +
      '<div class="rp-parts">' +
        '<button class="rp-part" type="button" id="rp-part-mouse" data-part="mouse"><span style="font-size:26px">🖱️</span><span>새 마우스 꽂기</span></button>' +
        '<button class="rp-part" type="button" id="rp-part-kb" data-part="kb"><span style="font-size:26px">⌨️</span><span>새 키보드 꽂기</span></button>' +
      '</div>' +
      '<button class="rp-btn rp-test disabled" type="button" id="rp-test">🖱️ 딸깍! 테스트</button>' +
    '</div>'
  );
  repHint('불량 마우스·키보드를 하나씩 탭해서 뽑아내자!');
  const slots = document.querySelectorAll('#rep-stage .rp-slot');
  for (let i = 0; i < slots.length; i++) {
    slots[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Rep.active || Rep.done || Rep.phase !== 'gear') return;
      const s = this.getAttribute('data-slot');
      if (Rep.det[s]) return;
      Rep.det[s] = true; this.classList.add('empty');
      const ico = $('rp-slot-' + s), lab = $('rp-lab-' + s);
      if (ico) ico.textContent = '⬜';
      if (lab) lab.textContent = '빈 포트';
      try { Sound.plop(); } catch (er) {}
      repHint('뽑았다! 이제 새 ' + (s === 'mouse' ? '마우스' : '키보드') + '를 꽂자!');
      if (Rep.det.mouse && Rep.det.kb) repStep(1);
    }, { passive: false });
  }
  ['mouse', 'kb'].forEach(function (part) {
    const b = $('rp-part-' + part);
    if (!b) return;
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Rep.active || Rep.done || Rep.phase !== 'gear' || Rep.plug[part]) return;
      if (!Rep.det[part]) {
        Rep.mistakes++; try { Sound.buzz(); } catch (er) {}
        repHint('먼저 불량 ' + (part === 'mouse' ? '마우스' : '키보드') + '를 탭해서 뽑아야 해!');
        return;
      }
      Rep.plug[part] = true; b.classList.add('used');
      const slot = document.querySelector('#rep-stage .rp-slot[data-slot="' + part + '"]');
      if (slot) { slot.classList.remove('empty'); slot.classList.add('ok'); }
      const ico = $('rp-slot-' + part), lab = $('rp-lab-' + part);
      if (ico) ico.textContent = part === 'mouse' ? '🖱️' : '⌨️';
      if (lab) lab.textContent = '새 부품 장착!';
      try { Sound.canCrack(); } catch (er) {}
      repHint((part === 'mouse' ? '마우스' : '키보드') + ' 딸깍! 꽂았다!');
      if (Rep.plug.mouse && Rep.plug.kb) {
        const t = $('rp-test'); if (t) t.classList.remove('disabled');
        repStep(2); repHint('이제 [딸깍! 테스트]를 눌러 확인하자!');
      }
    }, { passive: false });
  });
  const test = $('rp-test');
  if (test) test.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Rep.active || Rep.done) return;
    if (!(Rep.plug.mouse && Rep.plug.kb)) {
      Rep.mistakes++; try { Sound.buzz(); } catch (er) {}
      repHint('새 마우스·키보드를 둘 다 꽂아야 테스트할 수 있어!'); return;
    }
    try { Sound.canCrack(); Sound.ding(); } catch (er) {}
    repStep(3); repSuccess();
  }, { passive: false });
}

/* ---- ③ 에어컨 온도 조절: −/+ 로 적정 구간(22~24°C) 맞추기 → 바람 켜기 ---- */
function repSetupAir() {
  Rep.phase = 'air'; Rep.tgtLo = 22; Rep.tgtHi = 24; Rep.lo = 16; Rep.hi = 30;
  Rep.temp = Math.random() < 0.5 ? 28 : 17;
  repSetSteps(['−/+로 적정 온도 맞추기', '바람 켜기']);
  repStage(
    '<div class="rp-air">' +
      '<div class="rp-temp" id="rp-tempbox"><b id="rp-temp">' + Rep.temp + '</b><span>°C</span></div>' +
      '<div class="rp-thermo">' +
        '<div class="rp-zone" id="rp-zone"></div>' +
        '<div class="rp-tempbar" id="rp-tempbar"></div>' +
      '</div>' +
      '<div class="rp-air-row">' +
        '<button class="rp-step" type="button" id="rp-minus" aria-label="온도 내리기">−</button>' +
        '<div class="rp-air-info">손님이 원하는 적정 온도<b id="rp-goal">' + Rep.tgtLo + '~' + Rep.tgtHi + '°C</b></div>' +
        '<button class="rp-step" type="button" id="rp-plus" aria-label="온도 올리기">＋</button>' +
      '</div>' +
      '<button class="rp-btn blue disabled" type="button" id="rp-ok">❄️ 적정 온도! 바람 켜기</button>' +
    '</div>'
  );
  const zoneEl = $('rp-zone');
  if (zoneEl) {
    const span = Rep.hi - Rep.lo;
    zoneEl.style.left = ((Rep.tgtLo - Rep.lo) / span * 100).toFixed(1) + '%';
    zoneEl.style.width = ((Rep.tgtHi - Rep.tgtLo + 1) / span * 100).toFixed(1) + '%';
  }
  const step = function (d) {
    Rep.temp = clamp(Rep.temp + d, Rep.lo, Rep.hi);
    try { Sound.tap(); } catch (er) {}
    repAirRender();
  };
  const mn = $('rp-minus'), pl = $('rp-plus'), ok = $('rp-ok');
  if (mn) mn.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (Rep.active && !Rep.done) step(-1); }, { passive: false });
  if (pl) pl.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (Rep.active && !Rep.done) step(1); }, { passive: false });
  if (ok) ok.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Rep.active || Rep.done) return;
    if (Rep.temp < Rep.tgtLo || Rep.temp > Rep.tgtHi) { Rep.mistakes++; try { Sound.buzz(); } catch (er) {} repHint('아직 적정 구간이 아니야! 초록 구간(' + Rep.tgtLo + '~' + Rep.tgtHi + '°C)에 맞춰!'); return; }
    try { Sound.ding(); } catch (er) {}
    repStep(2); repSuccess();
  }, { passive: false });
  repAirRender();
  repHint('−/+ 로 온도를 초록 적정 구간(' + Rep.tgtLo + '~' + Rep.tgtHi + '°C)에 맞추자!');
}
function repAirRender() {
  const tEl = $('rp-temp'); if (tEl) tEl.textContent = Rep.temp;
  const box = $('rp-tempbox'); if (box) box.classList.toggle('in', Rep.temp >= Rep.tgtLo && Rep.temp <= Rep.tgtHi);
  const span = Rep.hi - Rep.lo;
  const tb = $('rp-tempbar'); if (tb) tb.style.left = ((Rep.temp - Rep.lo) / span * 100).toFixed(1) + '%';
  const ok = $('rp-ok'); if (ok) ok.classList.toggle('disabled', !(Rep.temp >= Rep.tgtLo && Rep.temp <= Rep.tgtHi));
  if (Rep.active && !Rep.done && Rep.temp >= Rep.tgtLo && Rep.temp <= Rep.tgtHi) { repHint('딱 좋아! 이제 [❄️ 적정 온도! 바람 켜기]를 눌러!'); repStep(1); }
}

/* ---- ④ 옆자리 시끄러워요!: 타이밍 게이지 초록 존에서 '주의 주기!' 2번 ---- */
function repSetupNoise() {
  Rep.phase = 'noise'; Rep.need = 2; Rep.hits = 0; Rep.needle = 0; Rep.ndir = 1; Rep.zhw = 0.15;
  Rep.zc = rnd(0.4, 0.78);
  repSetSteps(['초록 존에서 주의 주기 ×2']);
  repStage(
    '<div class="rp-noise">' +
      '<div class="rp-lane"><div class="rp-lane-zone" id="rp-nzone"></div><div class="rp-lane-needle" id="rp-nneedle"></div></div>' +
      '<div class="rp-noise-count" id="rp-ncount">주의 주기 0 / ' + Rep.need + '</div>' +
      '<button class="rp-btn rp-shush" type="button" id="rp-shush">🤫 주의 주기!</button>' +
    '</div>'
  );
  repNoiseZone();
  repHint('바늘이 초록 존에 들어오면 [🤫 주의 주기!]를 눌러!');
  const b = $('rp-shush');
  if (b) b.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Rep.active || Rep.done || Rep.phase !== 'noise') return;
    if (Math.abs(Rep.needle - Rep.zc) <= Rep.zhw) {
      Rep.hits++;
      try { Sound.calmTick(); } catch (er) {}
      const cnt = $('rp-ncount'); if (cnt) cnt.textContent = '주의 주기 ' + Rep.hits + ' / ' + Rep.need;
      if (Rep.hits >= Rep.need) { repStep(2); try { Sound.calmDone(); } catch (er) {} repSuccess(); return; }
      let nz = rnd(0.2, 0.8);
      for (let tr = 0; tr < 10 && Math.abs(nz - Rep.needle) < 0.34; tr++) nz = rnd(0.2, 0.8);
      Rep.zc = nz; repNoiseZone(); repStep(1);
      repHint('좋아! 한 번 더 — 초록 존에서 [🤫 주의 주기!]');
    } else {
      Rep.mistakes++;
      try { Sound.buzz(); } catch (er) {}
      repHint('타이밍 놓쳤다! 바늘이 초록 존에 들어올 때 눌러!');
    }
  }, { passive: false });
}
function repNoiseZone() {
  const z = $('rp-nzone');
  if (z) { z.style.left = ((Rep.zc - Rep.zhw) * 100).toFixed(1) + '%'; z.style.width = ((Rep.zhw * 2) * 100).toFixed(1) + '%'; }
  const n = $('rp-nneedle'); if (n) n.style.left = (Rep.needle * 100).toFixed(1) + '%';
}

/* ---- ⑤ 영수증 3연타 · 휴지 리필 · 카드 단말기 꾹 ---- */
function repSetupEtc() {
  const lbl = (Rep.comp && Rep.comp.label) || '';
  Rep.phase = 'etc'; Rep.pull = 0; Rep.tapAt = 0; Rep.hold = false;
  let icon = '🧾', btnTxt = '🧾 영수증 3연타로 빼기!', hint = '걸린 영수증을 톡톡톡 3번 뽑자!', stepTxt = '영수증 3연타로 빼기';
  if (lbl.indexOf('휴지') >= 0) { Rep.sub = 'tissue'; icon = '🧻'; btnTxt = '🧻 휴지 리필 3연타!'; hint = '휴지 롤을 톡톡톡 3번 채우자!'; stepTxt = '휴지 리필 3연타'; }
  else if (lbl.indexOf('충전') >= 0) { Rep.sub = 'charge'; icon = '💳'; btnTxt = '💳 카드 단말기 꾹 눌러 재인식!'; hint = '카드 단말기 버튼을 1.3초 꾹 눌러 재인식하자!'; stepTxt = '카드 단말기 꾹 재인식'; }
  else { Rep.sub = 'receipt'; }
  repSetSteps([stepTxt]);
  repStage(
    '<div class="rp-etc">' +
      '<div class="rp-paper" id="rp-paper">' + icon + '</div>' +
      '<div class="rp-gauge"><i id="rp-gauge-fill"></i></div>' +
      '<button class="rp-btn' + (Rep.sub === 'charge' ? ' hold' : '') + '" type="button" id="rp-pull">' + btnTxt + '</button>' +
    '</div>'
  );
  repGauge(0);
  repHint(hint);
  const b = $('rp-pull');
  if (!b) return;
  if (Rep.sub === 'charge') {
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Rep.active || Rep.done) return;
      Rep.hold = true; b.classList.add('holding'); Rep.holdStart = performance.now();
      try { Sound.unlock(); Sound.ui(); } catch (er) {}
    }, { passive: false });
  } else {
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Rep.active || Rep.done) return;
      const now = performance.now();
      if (now - Rep.tapAt < 120) return;
      Rep.tapAt = now;
      Rep.pull = Math.min(3, Rep.pull + 1);
      try { if (Rep.sub === 'tissue') Sound.plop(); else Sound.canCrack(); } catch (er) {}
      repGauge(Rep.pull / 3 * 100);
      const pp = $('rp-paper');
      if (pp) { pp.classList.remove('shake'); void pp.offsetWidth; pp.classList.add('shake'); if (Rep.sub === 'receipt') pp.style.transform = 'translateX(' + (Rep.pull * 9) + 'px)'; }
      repHint((Rep.sub === 'tissue' ? '휴지 리필 ' : '영수증 뽑기 ') + Rep.pull + ' / 3!'); repStep(Rep.pull);
      if (Rep.pull >= 3) { try { Sound.ding(); } catch (er) {} repSuccess(); }
    }, { passive: false });
  }
}

// 프레임마다 호출 — 모달 동안 월드 시간·인내심은 정지되므로 여기서 미니게임만 진행
function updateRepair(dt) {
  if (!Rep.active || Rep.done) return;
  if (Rep.type === 'lag') {
    const nowMs = performance.now();
    if (Rep.phase === 'hold') {
      // v5.2: 프레임 속도와 무관한 실제 시간(performance.now) 기준 1.2초 홀드
      if (Rep.hold && Rep.holdStart) {
        Rep.p = clamp((nowMs - Rep.holdStart) / 1200, 0, 1);
        if (Rep.p - (Rep._holdTick || 0) > 0.22) { Rep._holdTick = Rep.p; try { Sound.cookBlip(); } catch (e) {} }
      } else {
        Rep.holdStart = 0;
        if (Rep.p > 0) Rep.p = Math.max(0, Rep.p - dt * 2.4);
      }
      repGauge(Rep.p * 100);
      const pct = $('rp-pct');
      if (pct) pct.textContent = Rep.p > 0.01 ? (Rep.hold ? '⏻ 꾹... ' + Math.round(Rep.p * 100) + '%' : '계속 꾹 누르고 있어!') : '⏻ 전원 버튼을 1.2초 꾹!';
      if (Rep.p >= 1) {
        Rep.p = 0; Rep.hold = false; Rep.holdStart = 0; Rep.phase = 'off'; Rep._holdTick = 0;
        const b = $('rp-power'); if (b) b.classList.remove('on');
        const sc = $('rp-screen'); if (sc) { sc.classList.add('off'); sc.textContent = '⚫ 전원 꺼짐'; }
        repGauge(0);
        const pct2 = $('rp-pct'); if (pct2) pct2.textContent = '⚫ 전원 꺼짐 — 다시 켜기!';
        try { Sound.fireOff(); } catch (e) {}
        repHint('전원이 꺼졌다! 이제 전원 버튼을 톡 눌러 다시 켜자!');
        repStep(1);
      }
    } else if (Rep.phase === 'boot') {
      Rep.bootP = clamp((nowMs - Rep.bootStart) / 2200, 0, 1);
      repGauge(Rep.bootP * 100);
      const pctTxt = Math.round(Math.min(1, Rep.bootP) * 100) + '%';
      const sc = $('rp-screen'); if (sc) sc.textContent = Rep.bootP >= 1 ? '✅ 정상 부팅!' : '💻 부팅 ' + pctTxt;
      const pct = $('rp-pct'); if (pct) pct.textContent = Rep.bootP >= 1 ? '✅ 부팅 완료!' : '부팅 중... ' + pctTxt;
      if (Rep.bootP - Rep._bootSnd > 0.35) { Rep._bootSnd = Rep.bootP; try { Sound.cookBlip(); } catch (e) {} }
      if (Rep.bootP >= 1) { repStep(3); try { Sound.ding(); } catch (e) {} repSuccess(); }
    }
    return;
  }
  if (Rep.type === 'noise') {
    const sp = 0.42 + Rep.hits * 0.10;
    Rep.needle += Rep.ndir * sp * dt;
    if (Rep.needle > 1) { Rep.needle = 1; Rep.ndir = -1; }
    if (Rep.needle < 0) { Rep.needle = 0; Rep.ndir = 1; }
    const n = $('rp-nneedle'); if (n) n.style.left = (Rep.needle * 100).toFixed(1) + '%';
    return;
  }
  if (Rep.type === 'etc' && Rep.sub === 'charge') {
    if (Rep.hold && Rep.holdStart) {
      Rep.p = clamp((performance.now() - Rep.holdStart) / 1300, 0, 1);
      if (Rep.p - (Rep._holdTick || 0) > 0.22) { Rep._holdTick = Rep.p; try { Sound.cookBlip(); } catch (e) {} }
    } else {
      Rep.holdStart = 0;
      if (Rep.p > 0) Rep.p = Math.max(0, Rep.p - dt * 2.4);
    }
    repGauge(Rep.p * 100);
    if (Rep.p >= 1) { Rep.p = 0; Rep.hold = false; Rep.holdStart = 0; repStep(1); try { Sound.ding(); } catch (e) {} repSuccess(); }
    else if (!Rep.hold && Rep.p <= 0.01) repHint('카드 단말기 버튼을 1.3초 꾹 누르고 있어!');
    return;
  }
}

/* v5.2: 꾹 누르기(홀드) 해제 — 손을 떼면 언제나 안전하게 해제 */
function repReleaseHold() {
  if (!Rep.active) return;
  Rep.hold = false;
  try {
    const pb = $('rp-power'); if (pb) pb.classList.remove('on');
    const pl = $('rp-pull'); if (pl) pl.classList.remove('holding');
  } catch (e) {}
}
window.addEventListener('pointerup', repReleaseHold);
window.addEventListener('pointercancel', repReleaseHold);
window.addEventListener('blur', repReleaseHold);

/* =========================================================
   v5.5: 🤡 진상 빌런 직접 대응 미니게임 모달 (#villain-modal)
   - outside_food : 책상 위 외부 음식 3개(반찬통·보온병·김밥) 탭해서 치우기
   - dirty_kb     : 물티슈로 얼룩 3곳 문질러 닦기(2탭씩) + 빠진 키캡 2개 끼우기
   - game_tilt    : 초록 진정 존 타이밍 2회 → "진정하시고 서비스 드릴게요!"
   - adult_tab    : 🚨 유해 사이트 경고 → ✕ 강제 종료 3연속 → "차단 완료! 경고 1회!"
   - running_kid  : 타이밍 존에서 🛑 제지 → "PC방에선 걸어 다녀요!" → 원래 자리로
   모달이 열린 동안 월드 시간·빌런 타이머는 완전히 일시정지!
   ========================================================= */
const vilModalEl = $('villain-modal');
const Vil = {
  active: false, done: false, seat: null, kind: null, timer: null, sneak: false,
  stepIdx: 0, steps: [],
  outside: 0,
  scrub: [0, 0, 0], stains: 0, caps: 0,
  hits: 0, need: 2, needle: 0, ndir: 1, zc: 0.5, zhw: 0.16,
  taps: 0, lastTap: 0,
  mistakes: 0,
  smoke: null, hideIdx: 0, math: null, found: false, volume: 3   // v6.0
};
function vilStepsSet(steps) { Vil.steps = steps || []; Vil.stepIdx = 0; vilStepsRender(); }
function vilStepsRender() {
  const el = $('vil-steps'); if (!el) return;
  let h = '';
  for (let i = 0; i < Vil.steps.length; i++) {
    const cls = i < Vil.stepIdx ? 'done' : (i === Vil.stepIdx ? 'on' : '');
    h += '<span class="rep-step ' + cls + '">' + (i < Vil.stepIdx ? '✔ ' : (i + 1) + '. ') + Vil.steps[i] + '</span>';
  }
  el.innerHTML = h;
}
function vilStep(n) { if (n > Vil.stepIdx) { Vil.stepIdx = Math.min(n, Vil.steps.length); vilStepsRender(); } }
function vilHint(t) { const el = $('vil-hint'); if (el) el.textContent = t; }
function vilStage(html) { const el = $('vil-stage'); if (el) el.innerHTML = html; }

function openVillainModal(seat) {
  if (S.mode !== 'playing' || S.modal) return;
  const c = seat && seat.customer;
  const v = c && c.villain;
  if (!v) return;
  if (v.kind === 'running_kid' && v.state !== 'active') return;
  try { closePosDrawer(); toastRoot.innerHTML = ''; } catch (e) {}
  try { Sound.unlock(); Sound.ui(); } catch (e) {}
  if (Vil.timer) { clearTimeout(Vil.timer); Vil.timer = null; }
  Vil.active = true; Vil.done = false; Vil.seat = seat; Vil.kind = v.kind; Vil.sneak = !!(v.sneak); Vil.mistakes = 0; Vil.taps = 0; Vil.lastTap = 0; Vil.smoke = null;
  S.modal = 'villain';
  if (v.kind === 'outside_food') vilSetupOutside();
  else if (v.kind === 'dirty_kb') vilSetupDirty();
  else if (v.kind === 'game_tilt') vilSetupTilt();
  else if (v.kind === 'adult_tab') vilSetupAdult();
  else if (v.kind === 'running_kid') vilSetupKid();
  else vilSetupNew(v.kind, v);
  const def = villainDefOf(v);
  const res = $('vil-result'); if (res) res.classList.add('hidden');
  const ic = $('vil-icon'); if (ic) ic.textContent = def.icon;
  const nm = $('vil-name'); if (nm) nm.textContent = def.name;
  const st = $('vil-seat'); if (st) st.textContent = seat.id + '번석';
  if (vilModalEl) vilModalEl.classList.remove('hidden');
}

function closeVillainModal(abort) {
  if (Vil.timer) { clearTimeout(Vil.timer); Vil.timer = null; }
  try { if (vilModalEl) vilModalEl.classList.add('hidden'); } catch (e) {}
  const was = Vil.active, wasDone = Vil.done;
  Vil.active = false; Vil.done = false;
  if (S.modal === 'villain') S.modal = null;
  if (abort && was && !wasDone) { try { toast('⏸ 대응 중단 — 빌런은 그대로 남아 있어요!', '', 1200); } catch (e) {} }
  Vil.seat = null; Vil.kind = null; Vil.sneak = false; Vil.smoke = null;
}

function vilSuccess() {
  if (!Vil.active || Vil.done) return;
  Vil.done = true;
  const seat = Vil.seat;
  const sv = Vil.smoke || null;
  const v = sv ? sv.vil : (seat && seat.customer && seat.customer.villain);
  const def = villainDefOf(v) || VILLAIN_DEFS.angry;
  try { Sound.fanfare(); } catch (e) {}
  const res = $('vil-result'), st = $('vil-stamp'), sb = $('vil-rsub');
  if (st) st.textContent = def.stamp || '대응 완료!';
  if (sb) sb.textContent = def.rsub || '보너스 +₩2,000 · 🔥 콤보 +1';
  if (res) res.classList.remove('hidden');
  Vil.timer = setTimeout(function () {
    Vil.timer = null;
    if (!Vil.active) return;
    if (sv) { try { smokeVillainSuccess(sv); } catch (e) {} }
    else if (seat) { try { villainSuccess(seat); } catch (e) {} }
    closeVillainModal(false);
  }, 900);
}

/* ① 아줌마 외부 음식 — 책상 위 반찬통·보온병·김밥 3개 탭해서 치우기 */
function vilSetupOutside() {
  Vil.outside = 0;
  vilStepsSet(['책상 위 외부 음식 3개 치우기']);
  vilStage(
    '<div class="vil-out">' +
      '<div class="vo-desk">' +
        '<button class="vo-item" type="button" data-vo="0"><span class="vo-ico">🍱</span><span class="vo-lab">반찬통</span></button>' +
        '<button class="vo-item" type="button" data-vo="1"><span class="vo-ico">🍲</span><span class="vo-lab">보온병</span></button>' +
        '<button class="vo-item" type="button" data-vo="2"><span class="vo-ico">🍙</span><span class="vo-lab">김밥</span></button>' +
      '</div>' +
      '<div class="vo-count" id="vo-count">남은 외부 음식 3개</div>' +
      '<div class="vo-tray" id="vo-tray">🧺 보관함에 정중히 안내 0 / 3</div>' +
    '</div>'
  );
  vilHint('책상 위에 몰래 꺼낸 외부 음식 3개! 하나씩 탭해서 치우고 정중히 안내하자!');
  const items = document.querySelectorAll('#vil-stage .vo-item');
  for (let i = 0; i < items.length; i++) {
    items[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done) return;
      if (this.classList.contains('gone')) return;
      this.classList.add('gone');
      Vil.outside++;
      try { Sound.plop(); } catch (er) {}
      const cnt = $('vo-count'); if (cnt) cnt.textContent = '남은 외부 음식 ' + Math.max(0, 3 - Vil.outside) + '개';
      const tray = $('vo-tray'); if (tray) tray.textContent = '🧺 보관함에 정중히 안내 ' + Vil.outside + ' / 3';
      vilStep(Vil.outside);
      if (Vil.outside >= 3) { try { Sound.ding(); } catch (er) {} vilSuccess(); }
      else vilHint('좋아! 외부 음식 ' + Vil.outside + '/3 치웠어! 나머지도 탭해서 치우자!');
    }, { passive: false });
  }
}

/* ② 키보드 난장판 — 물티슈로 얼룩 3곳 닦기(2탭씩) + 빠진 키캡 2개 끼우기 */
function vilSetupDirty() {
  Vil.scrub = [0, 0, 0]; Vil.stains = 0; Vil.caps = 0;
  vilStepsSet(['물티슈로 얼룩 3곳 닦기', '빠진 키캡 2개 끼우기']);
  const rows = [['Q', 'W', 'E', 'R', 'T', 'Y'], ['A', 'S', 'D', 'F', 'G', 'H'], ['Z', 'X', 'C', 'V', 'B', 'N']];
  let kb = '';
  rows.forEach(function (row, ri) {
    kb += '<div class="vd-row">';
    row.forEach(function (k, ki) {
      const miss = (ri === 0 && ki === 2) || (ri === 2 && ki === 3);
      kb += miss ? '<button class="vd-key missing" type="button" data-cap="' + (ki === 2 ? '0' : '1') + '">?</button>' : '<span class="vd-key">' + k + '</span>';
    });
    kb += '</div>';
  });
  vilStage(
    '<div class="vil-dirty">' +
      '<div class="vd-desk">' +
        '<div class="vd-stains">' +
          '<button class="vd-stain" type="button" data-st="0"><i>🍜</i><b>라면 국물</b></button>' +
          '<button class="vd-stain" type="button" data-st="1"><i>🍪</i><b>과자 부스러기</b></button>' +
          '<button class="vd-stain" type="button" data-st="2"><i>🫗</i><b>끈적 얼룩</b></button>' +
        '</div>' +
        '<div class="vd-kbbox"><div class="vd-kb" id="vd-kb">' + kb + '</div><div class="vd-kblab">⌨️ 키보드 — 핑크 ? 자리에 새 키캡 끼우기!</div></div>' +
      '</div>' +
      '<div class="vd-count" id="vd-count">얼룩 0/3 · 키캡 0/2</div>' +
      '<div class="vd-wipe" id="vd-wipe">🧻 물티슈로 얼룩을 2번씩 문질러 닦자!</div>' +
    '</div>'
  );
  vilHint('물티슈로 얼룩 3곳을 각각 2번씩 닦고, 빠진 키캡 2개를 끼우자!');
  const stains = document.querySelectorAll('#vil-stage .vd-stain');
  for (let i = 0; i < stains.length; i++) {
    stains[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done) return;
      const idx = Number(this.getAttribute('data-st'));
      if (Vil.scrub[idx] >= 2) return;
      Vil.scrub[idx]++;
      try { Sound.pour(); } catch (er) {}
      this.classList.remove('wipe1', 'wipe2'); void this.offsetWidth;
      this.classList.add(Vil.scrub[idx] >= 2 ? 'wipe2' : 'wipe1');
      if (Vil.scrub[idx] >= 2) {
        this.classList.add('gone'); Vil.stains++;
        try { Sound.clean(); } catch (er) {}
        const w = $('vd-wipe'); if (w) w.textContent = '🧻 물티슈로 얼룩 ' + Vil.stains + ' / 3 닦음!';
        if (Vil.stains >= 3) { vilStep(1); vilHint('얼룩 다 닦았다! 이제 핑크 ? 키캡 2개를 끼우자!'); }
        else vilHint('얼룩 ' + Vil.stains + '/3 닦음! 나머지 얼룩도 문질러 닦자!');
      } else {
        vilHint('한 번 더 문질러 닦자! (얼룩 ' + (idx + 1) + '번 ' + Vil.scrub[idx] + '/2)');
      }
      vilDirtyCount();
    }, { passive: false });
  }
  const keys = document.querySelectorAll('#vil-stage .vd-key.missing');
  for (let i = 0; i < keys.length; i++) {
    keys[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || this.classList.contains('fixed')) return;
      const capId = this.getAttribute('data-cap');
      this.classList.add('fixed'); this.classList.remove('missing');
      this.textContent = capId === '0' ? 'E' : 'V';
      Vil.caps++;
      try { Sound.canCrack(); } catch (er) {}
      if (Vil.stains < 3) { vilHint('키캡은 끼웠지! 아직 얼룩이 남았어 — 물티슈로 얼룩도 3곳 다 닦자!'); }
      else if (Vil.caps >= 2) { try { Sound.ding(); } catch (er) {} vilSuccess(); }
      else vilHint('좋아! 나머지 키캡 하나도 끼우자! (키캡 ' + Vil.caps + '/2)');
      vilDirtyCount();
    }, { passive: false });
  }
}
function vilDirtyCount() {
  const cnt = $('vd-count'); if (cnt) cnt.textContent = '얼룩 ' + Vil.stains + '/3 · 키캡 ' + Vil.caps + '/2';
  if (Vil.active && !Vil.done && Vil.stains >= 3 && Vil.caps >= 2) { try { Sound.ding(); } catch (e) {} vilSuccess(); }
}

/* ③ 게임 데타 — 초록 진정 존 타이밍 2회 */
function vilSetupTilt() {
  Vil.need = 2; Vil.hits = 0; Vil.needle = 0; Vil.ndir = 1; Vil.zhw = 0.16;
  Vil.zc = rnd(0.42, 0.72);
  vilStepsSet(['초록 진정 존에서 진정 주기 ×2']);
  vilStage(
    '<div class="vil-tilt">' +
      '<div class="vt-face" id="vt-face">😤💢</div>' +
      '<div class="rp-lane"><div class="rp-lane-zone" id="vt-zone"></div><div class="rp-lane-needle" id="vt-needle"></div></div>' +
      '<div class="vt-count" id="vt-count">진정 0 / 2</div>' +
      '<button class="rp-btn vt-btn" type="button" id="vt-btn">🧘 진정하시고 서비스 드릴게요!</button>' +
    '</div>'
  );
  vilTiltZone();
  vilHint('바늘이 초록 진정 존에 들어오면 [🧘 진정하시고 서비스 드릴게요!]를 눌러!');
  const b = $('vt-btn');
  if (b) b.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Vil.active || Vil.done || Vil.kind !== 'game_tilt') return;
    if (Math.abs(Vil.needle - Vil.zc) <= Vil.zhw) {
      Vil.hits++;
      try { Sound.calmTick(); } catch (er) {}
      const face = $('vt-face'); if (face) face.textContent = Vil.hits >= 2 ? '😌✨' : '😮‍💨';
      const cnt = $('vt-count'); if (cnt) cnt.textContent = '진정 ' + Vil.hits + ' / ' + Vil.need;
      if (Vil.hits >= Vil.need) { vilStep(2); try { Sound.calmDone(); } catch (er) {} vilSuccess(); return; }
      let nz = rnd(0.22, 0.78);
      for (let tr = 0; tr < 12 && Math.abs(nz - Vil.needle) < 0.36; tr++) nz = rnd(0.22, 0.78);
      Vil.zc = nz; vilTiltZone(); vilStep(1);
      vilHint('좋아! 한 번 더 — 바늘이 초록 존에 들어오면 눌러!');
    } else {
      Vil.mistakes++;
      try { Sound.buzz(); } catch (er) {}
      vilHint('타이밍 놓쳤다! 바늘이 초록 존에 들어올 때 눌러!');
    }
  }, { passive: false });
}
function vilTiltZone() {
  const z = $('vt-zone');
  if (z) { z.style.left = ((Vil.zc - Vil.zhw) * 100).toFixed(1) + '%'; z.style.width = ((Vil.zhw * 2) * 100).toFixed(1) + '%'; }
  const n = $('vt-needle'); if (n) n.style.left = (Vil.needle * 100).toFixed(1) + '%';
}

/* ④ 유해 사이트 — PG 안전 모자이크 + ✕ 강제 종료 3연속 */
function vilSetupAdult() {
  Vil.taps = 0; Vil.lastTap = 0;
  vilStepsSet(['🚨 경고 ✕ 강제 종료 3연속!']);
  let blocks = '';
  const pal = ['#8d919e', '#b7bac6', '#5c6070', '#ff8fd0', '#ffc1e6', '#d9539f', '#6f7380', '#e6e8f0'];
  for (let i = 0; i < 48; i++) {
    const c = pal[(i * 5 + ((i / 8) | 0) * 3) % pal.length];
    blocks += '<i style="background:' + c + '"></i>';
  }
  vilStage(
    '<div class="vil-adult">' +
      '<div class="va-screen">' +
        '<div class="va-badge">🚨 유해 사이트 감지!</div>' +
        '<div class="va-mosaic" id="va-mosaic" aria-label="모자이크 처리된 화면">' + blocks + '</div>' +
        '<div class="va-foot">🔒 접속 차단 필요</div>' +
      '</div>' +
      '<div class="va-dots" id="va-dots"><i></i><i></i><i></i></div>' +
      '<button class="rp-btn va-btn" type="button" id="va-btn">✕ 강제 종료</button>' +
    '</div>'
  );
  vilHint('경고가 떴다! [✕ 강제 종료]를 3번 연속으로 눌러 화면을 차단하자!');
  const b = $('va-btn');
  if (b) b.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Vil.active || Vil.done || Vil.kind !== 'adult_tab') return;
    const now = performance.now();
    if (Vil.taps > 0 && now - Vil.lastTap > 1600) Vil.taps = 0;
    Vil.lastTap = now;
    Vil.taps++;
    try { Sound.alarm(); } catch (er) {}
    const dots = document.querySelectorAll('#va-dots i');
    for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < Vil.taps);
    const m = $('va-mosaic'); if (m) { m.classList.remove('shaking'); void m.offsetWidth; m.classList.add('shaking'); }
    if (Vil.taps >= 3) { vilStep(1); try { Sound.ding(); } catch (er) {} vilSuccess(); return; }
    vilHint('좋아! 이어서 ✕ 강제 종료! (' + Vil.taps + '/3 연속)');
  }, { passive: false });
}

/* ⑤ 잼민이 제지 — 타이밍 존에서 🛑 제지 → "PC방에선 걸어 다녀요!" */
/*    v5.5.1: 🥷 몰래 들어온 잼민이 — 타이밍 존에서 🛑 퇴실! → "밤 10시 이후 청소년 출입 금지!" 안내 → 입구로 퇴장 */
function vilSetupKid() {
  const sv = Vil.seat && Vil.seat.customer && Vil.seat.customer.villain;
  const sneak = !!(Vil.sneak || (sv && sv.sneak));
  Vil.hits = 0; Vil.need = 1; Vil.needle = 0; Vil.ndir = 1; Vil.zhw = 0.15; Vil.zc = rnd(0.4, 0.74);
  if (sneak) {
    const q = (sv && sv.quote) || SNEAK_KID_QUOTES[0];
    vilStepsSet(['타이밍 존에서 🛑 퇴실!', '“밤 10시 이후 청소년 출입 금지!” 안내']);
    vilStage(
      '<div class="vil-kid sneak">' +
        '<div class="vk-scene"><div class="vk-runner" id="vk-runner">🥷</div><div class="vk-say" id="vk-say">“' + q + '”</div></div>' +
        '<div class="rp-lane"><div class="rp-lane-zone" id="vk-zone"></div><div class="rp-lane-needle" id="vk-needle"></div></div>' +
        '<button class="rp-btn vk-btn" type="button" id="vk-btn">🛑 퇴실! 몰래 잼민이!</button>' +
      '</div>'
    );
    vilKidZone();
    vilHint('밤 10시 이후 청소년 출입 금지! 정중히 퇴실시키자!');
  } else {
    vilStepsSet(['타이밍 존에서 🛑 제지!', '“PC방에선 걸어 다녀요!” 안내']);
    vilStage(
      '<div class="vil-kid">' +
        '<div class="vk-scene"><div class="vk-runner" id="vk-runner">🏃</div><div class="vk-say" id="vk-say">“우와아아! 뛰는 게 재밌어!”</div></div>' +
        '<div class="rp-lane"><div class="rp-lane-zone" id="vk-zone"></div><div class="rp-lane-needle" id="vk-needle"></div></div>' +
        '<button class="rp-btn vk-btn" type="button" id="vk-btn">🛑 제지 — “PC방에선 걸어 다녀요!”</button>' +
      '</div>'
    );
    vilKidZone();
    vilHint('바늘이 초록 존에 들어오면 [🛑 제지]를 눌러 “PC방에선 걸어 다녀요!”라고 안내하자!');
  }
  const b = $('vk-btn');
  if (b) b.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Vil.active || Vil.done || Vil.kind !== 'running_kid') return;
    if (Math.abs(Vil.needle - Vil.zc) <= Vil.zhw) {
      Vil.hits = 1;
      try { Sound.calmDone(); } catch (er) {}
      if (sneak) {
        const say = $('vk-say'); if (say) say.textContent = '“밤 10시 이후엔 청소년 출입 금지예요!”';
        const runner = $('vk-runner'); if (runner) runner.textContent = '🚪';
        vilStep(2); vilHint('잼민이: “…헉, 들켰다! 다음에 올게요…” — 입구로 쪼르르 퇴장!');
      } else {
        const say = $('vk-say'); if (say) say.textContent = '“PC방에선 걸어 다녀요!”';
        const runner = $('vk-runner'); if (runner) runner.textContent = '🧍';
        vilStep(2); vilHint('잼민이: “…네, 걸어 다닐게요…” — 원래 자리로 돌아갑니다!');
      }
      vilSuccess();
    } else {
      Vil.mistakes++;
      try { Sound.buzz(); } catch (er) {}
      vilHint(sneak ? '타이밍 놓쳤다! 바늘이 초록 존에 들어올 때 [🛑 퇴실!]을 누르자!' : '타이밍 놓쳤다! 바늘이 초록 존에 들어올 때 눌러!');
    }
  }, { passive: false });
}
function vilKidZone() {
  const z = $('vk-zone');
  if (z) { z.style.left = ((Vil.zc - Vil.zhw) * 100).toFixed(1) + '%'; z.style.width = ((Vil.zhw * 2) * 100).toFixed(1) + '%'; }
  const n = $('vk-needle'); if (n) n.style.left = (Vil.needle * 100).toFixed(1) + '%';
}

/* =========================================================
   v6.0: 신규 빌런 패밀리 대응 미니게임 (잼민이 · 아줌마 · 비행청소년 · 흡연실)
   ========================================================= */
function vilNewLaneZone() {
  const z = $('vn-zone');
  if (z) { z.style.left = ((Vil.zc - Vil.zhw) * 100).toFixed(1) + '%'; z.style.width = ((Vil.zhw * 2) * 100).toFixed(1) + '%'; }
  const n = $('vn-needle'); if (n) n.style.left = (Vil.needle * 100).toFixed(1) + '%';
}
function vilLaneSetup(need, steps, btnId, btnLabel, extraHtml) {
  Vil.hits = 0; Vil.need = need; Vil.needle = 0; Vil.ndir = 1; Vil.zhw = 0.15; Vil.zc = rnd(0.42, 0.72);
  vilStepsSet(steps);
  vilStage('<div class="vil-new">' + (extraHtml || '') +
    '<div class="rp-lane"><div class="rp-lane-zone" id="vn-zone"></div><div class="rp-lane-needle" id="vn-needle"></div></div>' +
    '<div class="vn-count" id="vn-count">0 / ' + need + '</div>' +
    '<button class="rp-btn vn-btn" type="button" id="' + btnId + '">' + btnLabel + '</button></div>');
  vilNewLaneZone();
}
function vilLaneBind(kind, btnId, onHit, onMiss) {
  const b = $(btnId); if (!b) return;
  b.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Vil.active || Vil.done || Vil.kind !== kind) return;
    if (Math.abs(Vil.needle - Vil.zc) <= Vil.zhw) onHit();
    else { Vil.mistakes++; try { Sound.buzz(); } catch (er) {} if (onMiss) onMiss(); }
  }, { passive: false });
}
function vilTwoStep(kind, steps, aLab, aHint, bLab, bHint, extra) {
  Vil.taps = 0; Vil.need = 2;
  vilStepsSet(steps);
  vilStage('<div class="vil-new">' + (extra || '') + '<div class="vn-count" id="vn-count">1 / 2</div><button class="rp-btn vn-btn" type="button" id="vn-step">' + aLab + '</button></div>');
  vilHint(aHint);
  const b = $('vn-step');
  if (!b) return;
  b.addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Vil.active || Vil.done || Vil.kind !== kind) return;
    if (Vil.taps === 0) {
      Vil.taps = 1; b.textContent = bLab;
      const c = $('vn-count'); if (c) c.textContent = '2 / 2';
      const bg = $('vn-big'); if (bg) bg.textContent = '😮';
      try { Sound.calmTick(); } catch (er) {}
      vilStep(1); vilHint(bHint);
    } else {
      vilStep(2);
      const bg = $('vn-big'); if (bg) bg.textContent = '✨';
      try { Sound.ding(); } catch (er) {}
      vilSuccess();
    }
  }, { passive: false });
}
function vilMathNew() {
  const op = pick(['+', '-', '×']);
  let a, b, ans;
  if (op === '+') { a = rndInt(3, 12); b = rndInt(3, 12); ans = a + b; }
  else if (op === '-') { a = rndInt(6, 16); b = rndInt(1, a - 1); ans = a - b; }
  else { a = rndInt(2, 9); b = rndInt(2, 9); ans = a * b; }
  const opts = [ans];
  let guard = 0;
  while (opts.length < 3 && guard++ < 100) {
    const d = ans + rndInt(-9, 9);
    if (d === ans || d < 0 || opts.indexOf(d) >= 0) continue;
    opts.push(d);
  }
  while (opts.length < 3) opts.push(ans + opts.length);
  for (let i = opts.length - 1; i > 0; i--) { const j = rndInt(0, i); const t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
  Vil.math = { q: a + ' ' + op + ' ' + b + ' = ?', ans: ans };
  let html = '<div class="vil-new"><div class="vn-math-q" id="vn-math-q">' + Vil.math.q + '</div><div class="vn-math-opts">';
  for (let i = 0; i < opts.length; i++) html += '<button class="vn-opt" type="button" data-v="' + opts[i] + '">' + opts[i] + '</button>';
  html += '</div><div class="vn-count" id="vn-count">정답을 골라보세요!</div></div>';
  vilStage(html);
  const btns = document.querySelectorAll('#vil-stage .vn-opt');
  for (let i = 0; i < btns.length; i++) btns[i].addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (!Vil.active || Vil.done || !Vil.math) return;
    const val = Number(this.getAttribute('data-v'));
    if (val === Vil.math.ans) {
      this.classList.add('ok');
      try { Sound.ding(); Sound.calmDone(); } catch (er) {}
      vilStep(1); vilSuccess();
    } else {
      Vil.mistakes++; this.classList.add('bad');
      try { Sound.buzz(); } catch (er) {}
      vilHint('땡! 다시 계산해보자 — 새 문제 나온다!');
      setTimeout(function () { if (Vil.active && !Vil.done && Vil.kind === 'kid_math') vilMathNew(); }, 600);
    }
  }, { passive: false });
}
function vilSetupSmoke(kind) {
  if (kind === 'smoke_butt') {
    Vil.outside = 0; Vil.need = 3;
    vilStepsSet(['바닥 꽁초 3개 줍기']);
    vilStage('<div class="vil-new"><div class="vn-grid3">' +
      '<button class="vn-butt" type="button"><i>🚬</i><b>꽁초 1</b></button>' +
      '<button class="vn-butt" type="button"><i>🚬</i><b>꽁초 2</b></button>' +
      '<button class="vn-butt" type="button"><i>🚬</i><b>꽁초 3</b></button></div>' +
      '<div class="vn-count" id="vn-count">남은 꽁초 3개</div></div>');
    vilHint('흡연실 바닥에 꽁초 3개! 하나씩 탭해서 주워 담자!');
    const bts = document.querySelectorAll('#vil-stage .vn-butt');
    for (let i = 0; i < bts.length; i++) bts[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || this.classList.contains('gone')) return;
      this.classList.add('gone'); Vil.outside++;
      try { Sound.plop(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '남은 꽁초 ' + Math.max(0, 3 - Vil.outside) + '개';
      vilStep(Math.min(1, Vil.outside));
      if (Vil.outside >= 3) { try { Sound.ding(); } catch (er) {} vilSuccess(); }
      else vilHint('꽁초 ' + Vil.outside + '/3 주웠다! 나머지도 주우러 가자!');
    }, { passive: false });
    return;
  }
  if (kind === 'smoke_door') {
    vilTwoStep('smoke_door', ['유리문 닫기', '환풍기 ON!'], '🚪 유리문 닫기!', '문을 닫았다! 이제 [🌀 환풍기 ON!]을 눌러 연기를 빼자!', '🌀 환풍기 ON!', '윙윙~ 연기가 쏙 빠져나갔다!', '<div class="vn-big" id="vn-big">🪟💨</div>');
    vilHint('문을 활짝 열어놓고 피우는 중! 유리문을 닫고 환풍기를 켜자!');
    return;
  }
  if (kind === 'smoke_minor') {
    Vil.found = false;
    vilStepsSet(['🪪 신분증 확인', '🚪 퇴실 안내!']);
    vilStage('<div class="vil-new"><div class="vn-idcard" id="vn-idcard"><small>주민등록증</small><b>김민준</b><span>생년월일 2010.04.17</span><em>“어… 저 성인이에요!”</em></div>' +
      '<button class="rp-btn vn-btn" type="button" id="vn-idbtn">🪪 신분증 확인</button></div>');
    vilHint('흡연실에 몰래 들어온 꼬마! 신분증부터 확인하자!');
    const ib = $('vn-idbtn');
    if (ib) ib.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done) return;
      if (!Vil.found) {
        Vil.found = true; vilStep(1);
        const card = $('vn-idcard'); if (card) card.classList.add('minor');
        const em = card ? card.querySelector('em') : null; if (em) em.textContent = '🚨 2010년생 미성년자!';
        ib.textContent = '🚪 퇴실 안내!';
        try { Sound.stamp(); Sound.alarm(); } catch (er) {}
        vilHint('2010년생 미성년자다! 이제 [🚪 퇴실 안내!]를 눌러 내보내자!');
      } else {
        try { Sound.ding(); } catch (er) {}
        vilStep(2); vilSuccess();
      }
    }, { passive: false });
    return;
  }
  vilStepsSet(['대응하기']);
  vilStage('<div class="vil-new"><div class="vn-count">빌런을 정리하자!</div></div>');
  vilHint('가까이서 대응 버튼!');
}
function vilSetupNew(kind, v) {
  if (kind === 'kid_spill') {
    Vil.outside = 0; Vil.need = 3;
    vilStepsSet(['쏟아진 음료 3곳 닦기']);
    vilStage('<div class="vil-new"><div class="vn-grid3">' +
      '<button class="vn-spill" type="button" data-sp="0"><i>🥤</i><b>책상 콜라</b></button>' +
      '<button class="vn-spill" type="button" data-sp="1"><i>🍋</i><b>바닥 사이다</b></button>' +
      '<button class="vn-spill" type="button" data-sp="2"><i>🧃</i><b>바닥 주스</b></button></div>' +
      '<div class="vn-count" id="vn-count">남은 얼룩 3곳</div></div>');
    vilHint('쏟아진 음료가 3곳! 하나씩 탭해서 말끔히 닦자!');
    const sps = document.querySelectorAll('#vil-stage .vn-spill');
    for (let i = 0; i < sps.length; i++) sps[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || this.classList.contains('gone')) return;
      this.classList.add('gone'); Vil.outside++;
      try { Sound.pour(); Sound.clean(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '남은 얼룩 ' + Math.max(0, 3 - Vil.outside) + '곳';
      vilStep(Math.min(1, Vil.outside));
      if (Vil.outside >= 3) { try { Sound.ding(); } catch (er) {} vilSuccess(); }
      else vilHint('한 곳 닦았다! (' + Vil.outside + '/3) 나머지도 탭해서 닦자!');
    }, { passive: false });
    return;
  }
  if (kind === 'kid_hide') {
    Vil.hideIdx = rndInt(0, 3); Vil.found = false;
    vilStepsSet(['숨은 꼬마 찾기!']);
    const spots = [['🪑', '책상 밑'], ['🧾', '카운터 옆'], ['💺', '의자 뒤'], ['🪴', '화분 그늘']];
    let sh = '<div class="vil-new"><div class="vn-count">“발소리가 들리는 것 같은데…?”</div><div class="vn-grid2">';
    for (let i = 0; i < spots.length; i++) sh += '<button class="vn-spot" type="button" data-i="' + i + '"><i>' + spots[i][0] + '</i><b>' + spots[i][1] + '</b></button>';
    sh += '</div><div class="vn-count" id="vn-count">4곳 중 한 곳에 숨어 있어요!</div></div>';
    vilStage(sh);
    vilHint('책상·카운터·의자·화분 — 꼬마가 숨은 곳을 탭해서 찾아내자!');
    const sps = document.querySelectorAll('#vil-stage .vn-spot');
    for (let i = 0; i < sps.length; i++) sps[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || Vil.found) return;
      const idx = Number(this.getAttribute('data-i'));
      if (idx === Vil.hideIdx) {
        Vil.found = true; this.classList.add('found');
        const ic = this.querySelector('i'); if (ic) ic.textContent = '🧒';
        const bb = this.querySelector('b'); if (bb) bb.textContent = '찾았다!';
        const cc = $('vn-count'); if (cc) cc.textContent = '🧒 “히히, 들켰다!”';
        try { Sound.ding(); } catch (er) {}
        vilStep(1); vilSuccess();
      } else {
        Vil.mistakes++;
        this.classList.add('empty');
        try { Sound.buzz(); } catch (er) {}
        vilHint('거긴 없어! 다른 곳을 뒤져보자!');
      }
    }, { passive: false });
    return;
  }
  if (kind === 'kid_bother') {
    Vil.taps = 0; Vil.lastTap = 0; Vil.need = 3;
    vilStepsSet(['달라붙은 꼬마 떼어내기 3연타!']);
    vilStage('<div class="vil-new"><div class="vn-big" id="vn-big">🐛🧒</div><div class="vn-count" id="vn-count">떼어내기 0 / 3 연타!</div>' +
      '<button class="rp-btn vn-btn" type="button" id="vn-tap">🙌 떼어내기!</button></div>');
    vilHint('달라붙은 꼬마를 [🙌 떼어내기!] 3번 연속으로 떼어내자!');
    const bb = $('vn-tap');
    if (bb) bb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done) return;
      const now = performance.now();
      if (Vil.taps > 0 && now - Vil.lastTap > 1300) { Vil.taps = 0; vilHint('연속이 끊겼다! 처음부터 다시 3연타!'); }
      Vil.lastTap = now; Vil.taps++;
      try { Sound.calmTick(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '떼어내기 ' + Math.min(3, Vil.taps) + ' / 3 연타!';
      const bg = $('vn-big'); if (bg) { bg.classList.remove('shake'); void bg.offsetWidth; bg.classList.add('shake'); }
      vilStep(Vil.taps);
      if (Vil.taps >= 3) { try { Sound.calmDone(); } catch (er) {} vilSuccess(); }
      else vilHint('좋아! 이어서 [🙌 떼어내기!] (' + Vil.taps + '/3 연타)');
    }, { passive: false });
    return;
  }
  if (kind === 'kid_math') {
    vilStepsSet(['사칙연산 3지선다 정답 맞히기!']);
    vilMathNew();
    vilHint('잼민이의 수학 문제! 3지선다 중 정답을 탭하자!');
    return;
  }
  if (kind === 'kid_block') {
    vilLaneSetup(1, ['타이밍 존에서 정중히 비켜달라고 안내!', '“통행로는 모두의 거예요~”'], 'vn-lane-btn', '🙇 정중히 비켜달라고 안내!', '<div class="vn-big" id="vn-big">🚧🧒</div>');
    vilHint('바늘이 초록 존에 들어오면 [🙇 정중히 비켜달라고 안내!]를 눌러!');
    vilLaneBind('kid_block', 'vn-lane-btn', function () {
      try { Sound.calmDone(); } catch (er) {}
      const bg = $('vn-big'); if (bg) bg.textContent = '🧒➡️';
      vilStep(2); vilHint('잼민이: “…네, 비켜드릴게요!” — 통행로가 열렸다!');
      vilSuccess();
    }, function () { vilHint('타이밍 놓쳤다! 바늘이 초록 존에 들어올 때 눌러!'); });
    return;
  }
  if (kind === 'aju_smelly') {
    const dish = (v && v.dish) || pick(['홍어', '김치', '청국장']);
    const dIcon = dish === '홍어' ? '🐟' : (dish === '김치' ? '🥬' : '🥘');
    Vil.outside = 0; Vil.need = 3;
    vilStepsSet(['반찬 3개 치우기', '창문 열어 환기!']);
    vilStage('<div class="vil-new"><div class="vn-dish-name">😷 ' + dIcon + ' ' + dish + ' 냄새가 진동!</div><div class="vn-grid3">' +
      '<button class="vn-food" type="button"><i>' + dIcon + '</i><b>' + dish + '</b></button>' +
      '<button class="vn-food" type="button"><i>🍚</i><b>공기밥</b></button>' +
      '<button class="vn-food" type="button"><i>🥢</i><b>젓가락</b></button></div>' +
      '<div class="vn-count" id="vn-count">남은 반찬 3개</div>' +
      '<button class="rp-btn vn-btn disabled" type="button" id="vn-window" disabled>🪟 창문 열어 환기!</button></div>');
    vilHint(dish + ' 냄새가 진동! 반찬 3개를 탭해서 치우자!');
    const fds = document.querySelectorAll('#vil-stage .vn-food');
    for (let i = 0; i < fds.length; i++) fds[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || this.classList.contains('gone')) return;
      this.classList.add('gone'); Vil.outside++;
      try { Sound.plop(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '남은 반찬 ' + Math.max(0, 3 - Vil.outside) + '개';
      if (Vil.outside >= 3) {
        vilStep(1); vilHint('반찬 다 치웠다! 이제 [🪟 창문 열어 환기!]를 눌러 냄새를 빼자!');
        const wb2 = $('vn-window'); if (wb2) { wb2.disabled = false; wb2.classList.remove('disabled'); }
        try { Sound.ding(); } catch (er) {}
      } else vilHint('반찬 ' + Vil.outside + '/3 치웠어! 나머지도 탭해서 치우자!');
    }, { passive: false });
    const wb = $('vn-window');
    if (wb) wb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || Vil.outside < 3) return;
      try { Sound.ding(); Sound.calmDone(); } catch (er) {}
      vilStep(2); vilSuccess();
    }, { passive: false });
    return;
  }
  if (kind === 'aju_burp') {
    vilTwoStep('aju_burp', ['창문 열기', '탈취제 칙칙!'], '🪟 창문 활짝 열기!', '창문을 열었다! 이제 [🧴 탈취제 칙칙!]을 뿌리자!', '🧴 탈취제 칙칙!', '칙칙! 냄새가 사라졌다!', '<div class="vn-big" id="vn-big">🤢💨</div>');
    return;
  }
  if (kind === 'aju_hint') {
    vilTwoStep('aju_hint', ['정중히 제지!', '자리로 안내!'], '🙅 정중히 제지!', '“다른 손님 게임에 훈수는 안 돼요~” — 이제 [🪑 자리로 안내!]', '🪑 자리로 안내!', '“네, 조용히 할게요~”', '<div class="vn-big" id="vn-big">🗣️👩</div>');
    return;
  }
  if (kind === 'aju_snore') {
    Vil.taps = 0; Vil.lastTap = 0; Vil.need = 3;
    vilStepsSet(['톡톡 깨우기 3연타!']);
    vilStage('<div class="vil-new"><div class="vn-big" id="vn-big">😴💤</div><div class="vn-count" id="vn-count">톡톡 깨우기 0 / 3</div>' +
      '<button class="rp-btn vn-btn" type="button" id="vn-tap">👉 톡톡 깨우기!</button></div>');
    vilHint('코 자는 아줌마를 [👉 톡톡 깨우기!] 3번 톡톡톡 깨우자!');
    const sb = $('vn-tap');
    if (sb) sb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done) return;
      const now = performance.now();
      if (now - Vil.lastTap < 140) return;
      Vil.lastTap = now; Vil.taps++;
      try { Sound.calmTick(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '톡톡 깨우기 ' + Math.min(3, Vil.taps) + ' / 3';
      const bg = $('vn-big'); if (bg) bg.textContent = Vil.taps >= 3 ? '😳' : (Vil.taps === 2 ? '😪' : '😴');
      vilStep(Vil.taps);
      if (Vil.taps >= 3) { try { Sound.calmDone(); } catch (er) {} vilSuccess(); }
      else vilHint('톡톡! 한 번 더! (' + Vil.taps + '/3)');
    }, { passive: false });
    return;
  }
  if (kind === 'teen_curse') {
    vilTwoStep('teen_curse', ['⚠️ 경고!', '🤫 정숙 안내!'], '⚠️ 경고! 욕설 금지 안내', '“PC방 내 욕설은 금지예요!” — 이제 [🤫 정숙 안내!]', '🤫 정숙 안내!', '“네… 죄송합니다.”', '<div class="vn-big" id="vn-big">🤬😎</div>');
    return;
  }
  if (kind === 'teen_loud') {
    Vil.taps = 0; Vil.lastTap = 0; Vil.need = 3;
    vilStepsSet(['🔉 볼륨 3단계 낮추기']);
    vilStage('<div class="vil-new"><div class="vn-vol" id="vn-vol"><i class="on"></i><i class="on"></i><i class="on"></i></div><div class="vn-count" id="vn-count">볼륨 최대! 0 / 3</div>' +
      '<button class="rp-btn vn-btn" type="button" id="vn-tap">🔉 볼륨 낮추기!</button></div>');
    vilHint('헤드셋 볼륨이 최대다! [🔉 볼륨 낮추기!]를 3번 눌러 소리를 줄이자!');
    const lb = $('vn-tap');
    if (lb) lb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || Vil.taps >= 3) return;
      Vil.taps++;
      try { Sound.tap(); } catch (er) {}
      const bars = document.querySelectorAll('#vn-vol i');
      for (let i = 0; i < bars.length; i++) bars[i].classList.toggle('on', i < (3 - Vil.taps));
      const c = $('vn-count'); if (c) c.textContent = Vil.taps >= 3 ? '볼륨 0 — 조용해졌다!' : '볼륨 낮추는 중! ' + Vil.taps + ' / 3';
      vilStep(Vil.taps);
      if (Vil.taps >= 3) { try { Sound.calmDone(); } catch (er) {} vilSuccess(); }
      else vilHint('조금 더 줄이자! (' + Vil.taps + '/3)');
    }, { passive: false });
    return;
  }
  if (kind === 'teen_bother') {
    vilTwoStep('teen_bother', ['정중히 안내', '🪑 자리 분리 안내!'], '🙅 정중히 안내!', '“옆자리 손님 게임을 방해하면 안 돼요~” — 이제 [🪑 자리 분리 안내!]', '🪑 자리 분리 안내!', '“네… 떨어진 자리로 갈게요.”', '<div class="vn-big" id="vn-big">😈👤</div>');
    return;
  }
  if (kind === 'teen_extort') {
    vilTwoStep('teen_extort', ['🚨 즉시 중재!', '🚪 퇴실 경고!'], '🚨 즉시 중재!', '“금품 요구는 즉시 중재예요!” — 이제 [🚪 퇴실 경고!]', '🚪 퇴실 경고!', '“다음엔 퇴실이에요!” — 삥뜯기 중재 완료!', '<div class="vn-big" id="vn-big">💰😎</div>');
    return;
  }
  if (kind === 'teen_fight') {
    vilLaneSetup(2, ['초록 존에서 말리기 ×2!', '“싸우면 둘 다 퇴실이에요!”'], 'vn-lane-btn', '🥊 말려주세요!', '<div class="vn-big" id="vn-big">🥊💢</div>');
    vilHint('바늘이 초록 존에 들어오면 [🥊 말려주세요!]를 두 번 눌러 싸움을 말리자!');
    vilLaneBind('teen_fight', 'vn-lane-btn', function () {
      Vil.hits++;
      try { Sound.calmTick(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '말리기 ' + Vil.hits + ' / ' + Vil.need;
      if (Vil.hits >= Vil.need) { try { Sound.calmDone(); } catch (er) {} const bg = $('vn-big'); if (bg) bg.textContent = '🤝'; vilStep(2); vilSuccess(); return; }
      let nz = rnd(0.24, 0.76);
      for (let tr = 0; tr < 12 && Math.abs(nz - Vil.needle) < 0.34; tr++) nz = rnd(0.24, 0.76);
      Vil.zc = nz; vilNewLaneZone(); vilStep(1);
      vilHint('한 번 더! 바늘이 초록 존에 들어오면 [🥊 말려주세요!]');
    }, function () { vilHint('타이밍 놓쳤다! 초록 존에서 눌러!'); });
    return;
  }
  // ---- v6.0.2 (#15910): 📹 BJ 방송 빌런 4종 ----
  if (kind === 'bj_dance') {
    vilTwoStep('bj_dance', ['🎵 음악 정지!', '🙅 제지 — 방송은 조용히!'], '🎵 음악 정지!', '“별풍선 감사합니당!!” 갑자기 막춤! 먼저 [🎵 음악 정지!]를 누르자!', '🙅 제지 — 방송은 조용히!', 'BJ: “…앗, 죄송합니다!” — 막춤 제지 완료!', '<div class="vn-big" id="vn-big">📹🕺</div>');
    return;
  }
  if (kind === 'bj_throw') {
    Vil.outside = 0; Vil.need = 3;
    vilStepsSet(['던진 캔·흘린 음료 3곳 치우기']);
    vilStage('<div class="vil-new"><div class="vn-grid3">' +
      '<button class="vn-spill" type="button"><i>🥫</i><b>던진 캔 1</b></button>' +
      '<button class="vn-spill" type="button"><i>🥫</i><b>던진 캔 2</b></button>' +
      '<button class="vn-spill" type="button"><i>💧</i><b>흘린 음료</b></button></div>' +
      '<div class="vn-count" id="vn-count">남은 쓰레기 3곳</div></div>');
    vilHint('음료수를 먹고 캔을 팽팽 던졌다! 3곳을 하나씩 탭해서 치우자!');
    const bsp = document.querySelectorAll('#vil-stage .vn-spill');
    for (let i = 0; i < bsp.length; i++) bsp[i].addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || this.classList.contains('gone')) return;
      this.classList.add('gone'); Vil.outside++;
      try { Sound.plop(); Sound.clean(); } catch (er) {}
      const c = $('vn-count'); if (c) c.textContent = '남은 쓰레기 ' + Math.max(0, 3 - Vil.outside) + '곳';
      vilStep(Math.min(1, Vil.outside));
      if (Vil.outside >= 3) { try { Sound.ding(); } catch (er) {} vilSuccess(); }
      else vilHint('치웠다! (' + Vil.outside + '/3) 나머지도 탭해서 치우자!');
    }, { passive: false });
    return;
  }
  if (kind === 'bj_weird') {
    vilStepsSet(['📺 방송 경고 ✕ 송출 종료 3연타!']);
    let bblocks = '';
    const bpal = ['#8d919e', '#b7bac6', '#5c6070', '#b06bff', '#ffc1e6', '#d9539f', '#6f7380', '#e6e8f0'];
    for (let i = 0; i < 48; i++) bblocks += '<i style="background:' + bpal[(i * 5 + ((i / 8) | 0) * 3) % bpal.length] + '"></i>';
    vilStage(
      '<div class="vil-adult">' +
        '<div class="va-screen">' +
          '<div class="va-badge">📺 이상한 방송 송출 감지!</div>' +
          '<div class="va-mosaic" id="va-mosaic" aria-label="모자이크 처리된 방송 화면">' + bblocks + '</div>' +
          '<div class="va-foot">🔒 방송 송출 차단 필요</div>' +
        '</div>' +
        '<div class="va-dots" id="va-dots"><i></i><i></i><i></i></div>' +
        '<button class="rp-btn va-btn" type="button" id="va-btn">✕ 방송 송출 종료</button>' +
      '</div>'
    );
    vilHint('이상한 방송이 송출되고 있다! [✕ 방송 송출 종료]를 3번 연속으로 눌러 끄자!');
    const bwb = $('va-btn');
    if (bwb) bwb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || (Vil.kind !== 'adult_tab' && Vil.kind !== 'bj_weird')) return;
      const now = performance.now();
      if (Vil.taps > 0 && now - Vil.lastTap > 1600) Vil.taps = 0;
      Vil.lastTap = now; Vil.taps++;
      try { Sound.alarm(); } catch (er) {}
      const dots = document.querySelectorAll('#va-dots i');
      for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < Vil.taps);
      const m = $('va-mosaic'); if (m) { m.classList.remove('shaking'); void m.offsetWidth; m.classList.add('shaking'); }
      if (Vil.taps >= 3) { vilStep(1); try { Sound.ding(); } catch (er) {} vilSuccess(); return; }
      vilHint('좋아! 이어서 ✕ 방송 송출 종료! (' + Vil.taps + '/3 연속)');
    }, { passive: false });
    return;
  }
  if (kind === 'bj_noise') {
    Vil.taps = 0; Vil.lastTap = 0; Vil.need = 3;
    vilStepsSet(['🔉 볼륨 3단계 낮추기']);
    vilStage('<div class="vil-new"><div class="vn-vol" id="vn-vol"><i class="on"></i><i class="on"></i><i class="on"></i></div><div class="vn-count" id="vn-count">“구독 좋아요 알림설정!!” 볼륨 최대! 0 / 3</div>' +
      '<button class="rp-btn vn-btn" type="button" id="vn-tap">🔉 볼륨 낮추기!</button></div>');
    vilHint('BJ가 방송 소리를 최대로 틀었다! [🔉 볼륨 낮추기!]를 3번 눌러 줄이자!');
    const bnb = $('vn-tap');
    if (bnb) bnb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || Vil.kind !== 'bj_noise' || Vil.taps >= 3) return;
      Vil.taps++;
      try { Sound.tap(); } catch (er) {}
      const bars = document.querySelectorAll('#vn-vol i');
      for (let i = 0; i < bars.length; i++) bars[i].classList.toggle('on', i < (3 - Vil.taps));
      const c = $('vn-count'); if (c) c.textContent = Vil.taps >= 3 ? '볼륨 0 — 방송 소리 꺼짐!' : '볼륨 낮추는 중! ' + Vil.taps + ' / 3';
      vilStep(Vil.taps);
      if (Vil.taps >= 3) { try { Sound.calmDone(); } catch (er) {} vilSuccess(); }
      else vilHint('조금 더 줄이자! (' + Vil.taps + '/3)');
    }, { passive: false });
    return;
  }
  // ---- v6.0.2 (#15910): 💑 커플 빌런 — “그냥 기분이 나쁨” · 💔 정숙·자리 안내 2연타 ----
  if (kind === 'couple_annoy') {
    Vil.taps = 0; Vil.need = 2;
    vilStepsSet(['💔 정숙 안내!', '🪑 자리 안내!']);
    vilStage('<div class="vil-new"><div class="vn-big" id="vn-big">💑💕</div><div class="vn-count" id="vn-count">“그냥 기분이 나쁨” · 정숙·자리 안내 0 / 2</div>' +
      '<button class="rp-btn vn-btn" type="button" id="vn-step">💔 정숙 안내!</button></div>');
    vilHint('나란히 앉아 하트를 둥둥 띄우며 “그냥 기분이 나쁨”! [💔 정숙 안내!] → [🪑 자리 안내!] 2연타로 눈치를 챙기게 하자!');
    const cbb = $('vn-step');
    if (cbb) cbb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!Vil.active || Vil.done || Vil.kind !== 'couple_annoy') return;
      Vil.taps++;
      if (Vil.taps === 1) {
        try { Sound.calmTick(); } catch (er) {}
        cbb.textContent = '🪑 자리 안내!';
        const bg = $('vn-big'); if (bg) bg.textContent = '💔';
        const cc = $('vn-count'); if (cc) cc.textContent = '정숙 안내 완료! 이제 자리 안내! 1 / 2';
        vilStep(1); vilHint('“두 분~ 조용히 해주세요!” — 이제 [🪑 자리 안내!]를 눌러 눈치를 챙기게 하자!');
      } else {
        try { Sound.ding(); Sound.calmDone(); } catch (er) {}
        const bg = $('vn-big'); if (bg) bg.textContent = '✨';
        const cc = $('vn-count'); if (cc) cc.textContent = '눈치 챙김 완료! (+기분 회복)';
        vilStep(2); vilSuccess();
      }
    }, { passive: false });
    return;
  }
  if (kind === 'smoke_butt' || kind === 'smoke_door' || kind === 'smoke_minor') { vilSetupSmoke(kind); return; }
  vilStepsSet(['대응하기']);
  vilStage('<div class="vil-new"><div class="vn-count">빌런을 정리하자!</div></div>');
  vilHint('가까이서 대응 버튼!');
}

/* =========================================================
   v6.0: 🚬 흡연실 런타임 (전용 빌런 3종 · 드물게 발생)
   ========================================================= */
const SmokeRoom = { active: [], nextT: 0, seq: 0, smokerGroup: null };
function smokeRoomInside(x, z) { const SM = L.smoke; return x > SM.x0 - 0.05 && x < SM.x1 + 0.1 && z > SM.z0 - 0.05 && z < SM.z1 + 0.1; }
function smokeRoomNear() { const SM = L.smoke; return smokeRoomInside(alba.x, alba.z) || albaDist(SM.stand.x, SM.stand.z) < 2.1; }
function smokeSetDoor(open) { if (W.smoke) W.smoke.doorOpen = !!open; if (W.smokeDoor) W.smokeDoor.visible = !open; }
function smokeSetButts(show) { if (W.smokeButts) W.smokeButts.visible = !!show; }
function spawnSmokeSmoker() {
  try {
    if (SmokeRoom.smokerGroup && SmokeRoom.smokerGroup.parent) return;
    const look = { skin: '#E9BE79', hairStyle: 'short', hairHex: '#16161c', hairName: '검정', capHex: null, capName: null, glasses: 'none', beard: 'mustache', mole: 'none', eyes: 'round', brow: 'flat', mouth: 'flat', shirtHex: '#2a3a55', pantsHex: '#2b2f3a' };
    const g = buildChar(look, {});
    g.position.set(L.smoke.stand.x + 0.55, 0, L.smoke.stand.z + 0.6);
    g.rotation.y = 0.35;
    scene.add(g);
    SmokeRoom.smokerGroup = g;
  } catch (e) {}
}
function clearSmokeRoomRuntime() {
  for (let i = 0; i < SmokeRoom.active.length; i++) {
    const sv = SmokeRoom.active[i];
    try { setBubble('smoke_' + sv.id, null); } catch (e) {}
    try { if (sv.group && sv.group.parent) sv.group.parent.remove(sv.group); } catch (e) {}
  }
  SmokeRoom.active = []; SmokeRoom.nextT = 0;
  try { if (SmokeRoom.smokerGroup && SmokeRoom.smokerGroup.parent) SmokeRoom.smokerGroup.parent.remove(SmokeRoom.smokerGroup); } catch (e) {}
  SmokeRoom.smokerGroup = null;
  try { smokeSetDoor(false); smokeSetButts(false); } catch (e) {}
}
function spawnSmokeVillain(kind) {
  if (S.mode !== 'playing') return null;
  if (SmokeRoom.active.length >= 1) return null;
  kind = kind || pick(SMOKE_VILLAINS);
  const def = VILLAIN_DEFS[kind]; if (!def) return null;
  const SM = L.smoke;
  const id = ++SmokeRoom.seq;
  const dur = S.cfg.angryDur || 18;
  let look;
  if (kind === 'smoke_minor') look = { skin: '#F2C98A', hairStyle: 'bowl', hairHex: '#16161c', hairName: '검정', capHex: null, capName: null, glasses: 'none', beard: 'none', mole: 'none', eyes: 'round', brow: 'flat', mouth: 'smirk', shirtHex: '#ffd23f', pantsHex: '#2b3560' };
  else look = { skin: '#E9BE79', hairStyle: 'short', hairHex: '#16161c', hairName: '검정', capHex: null, capName: null, glasses: 'none', beard: kind === 'smoke_butt' ? 'marker' : 'none', mole: 'none', eyes: 'sharp', brow: 'sly', mouth: 'smirk', shirtHex: pick(['#2a3a55', '#41203a', '#2a2a3a']), pantsHex: '#2b2f3a' };
  const grp = buildChar(look, {});
  if (kind === 'smoke_minor') { try { grp.scale.setScalar(KID_SCALE); } catch (e) {} }
  grp.position.set(SM.stand.x, 0, SM.stand.z); grp.rotation.y = 0.25;
  scene.add(grp);
  const v = { kind: kind, quote: def.quote, t: dur, dur: dur, quoteT: 4.4, seatId: 0, family: 'smoke' };
  const sv = { id: id, kind: kind, t: dur, dur: dur, quoteT: 4.4, x: SM.stand.x, z: SM.stand.z, group: grp, vil: v };
  if (kind === 'smoke_door') smokeSetDoor(true);
  if (kind === 'smoke_butt') smokeSetButts(true);
  SmokeRoom.active.push(sv);
  S.stats.smokeSpawned = (S.stats.smokeSpawned || 0) + 1;
  try { Sound.slam(); shakeStage(); flash('red', 0.5); } catch (e) {}
  toast(def.icon + ' 흡연실: “' + def.quote + '” — 흡연실로 가서 대응!', 'bad', 2100);
  spawnFloat(def.icon + ' ' + def.short, [SM.stand.x, 1.5, SM.stand.z], '#ffb347', 1.1);
  return sv;
}
function smokeVillainSuccess(sv, bySpray) {
  if (!sv) return;
  const i = SmokeRoom.active.indexOf(sv); if (i >= 0) SmokeRoom.active.splice(i, 1);
  const def = villainDefOf(sv.vil) || VILLAIN_DEFS.smoke_butt;
  setBubble('smoke_' + sv.id, null);
  if (sv.kind === 'smoke_door') smokeSetDoor(false);
  if (sv.kind === 'smoke_butt') smokeSetButts(false);
  try { if (sv.group && sv.group.parent) sv.group.parent.remove(sv.group); } catch (e) {}
  S.stats.calmed = (S.stats.calmed || 0) + 1;
  S.stats.smokeCalmed = (S.stats.smokeCalmed || 0) + 1;
  if (sv.kind === 'smoke_minor') S.stats.smokeMinor = (S.stats.smokeMinor || 0) + 1;
  S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo || 0); updateComboHud();
  try { Sound.calmDone(); Sound.coin(); } catch (e) {}
  flash('gold', 0.8);
  spawnFloat('✨ ' + def.successShort + '!', [sv.x, 1.6, sv.z], '#7dffc4', 1.25);
  toast('🎉 흡연실 [' + def.name + '] ' + (bySpray ? '퇴치제로 즉시 정리! ' : '대응 성공! ') + (sv.kind === 'smoke_minor' ? '단속 보너스 +₩3,000' : '보너스 +₩2,000') + ' · 🔥 ' + S.combo + '콤보', 'gold', 2000);
}
function smokeVillainFail(sv) {
  if (!sv) return;
  const i = SmokeRoom.active.indexOf(sv); if (i >= 0) SmokeRoom.active.splice(i, 1);
  const def = villainDefOf(sv.vil) || VILLAIN_DEFS.smoke_butt;
  setBubble('smoke_' + sv.id, null);
  if (sv.kind === 'smoke_door') smokeSetDoor(false);
  if (sv.kind === 'smoke_butt') smokeSetButts(false);
  try { if (sv.group && sv.group.parent) sv.group.parent.remove(sv.group); } catch (e) {}
  S.stats.calmMissed = (S.stats.calmMissed || 0) + 1;
  S.combo = 0; updateComboHud();
  try { Sound.slam(); Sound.fail(); } catch (e) {}
  shakeStage(); flash('red', 1);
  toast('😱 흡연실 [' + def.name + '] 대응 실패! 멘탈 -1', 'bad', 1900);
  loseMental(1);
  addUnhappy('smoke_fail');
}
function updateSmokeRoom(dt) {
  if (!W.smoke) return;
  if (SmokeRoom.smokerGroup && SmokeRoom.smokerGroup.parent) {
    SmokeRoom.smokerGroup.position.y = Math.sin(S.tNow * 2.2) * 0.012;
    SmokeRoom.smokerGroup.rotation.y = 0.35 + Math.sin(S.tNow * 0.7) * 0.12;
    W.smoke.puffT -= dt;
    if (W.smoke.puffT <= 0) {
      W.smoke.puffT = rnd(0.28, 0.55);
      emitSteamPuff(L.smoke.stand.x + 0.55, 1.42, L.smoke.stand.z + 0.56, false);
    }
  }
  for (let i = SmokeRoom.active.length - 1; i >= 0; i--) {
    const sv = SmokeRoom.active[i];
    if (sv.quoteT > 0) sv.quoteT = Math.max(0, sv.quoteT - dt);
    sv.t -= dt;
    if (sv.group && sv.group.parent) {
      sv.group.position.y = Math.abs(Math.sin(S.tNow * 5)) * 0.02;
      if (sv.kind === 'smoke_door') {
        W.smoke.puffT -= dt * 0.5;
        if (W.smoke.puffT <= 0) { W.smoke.puffT = 0.14; emitSteamPuff(L.smoke.x0 + 0.3, 1.1, (L.smoke.doorZ0 + L.smoke.doorZ1) / 2, false); }
      }
    }
    if (sv.t <= 0) smokeVillainFail(sv);
  }
  if (SmokeRoom.active.length >= 1) return;
  if (S.cfg && S.cfg.isKid) return;   // v6.0.1: 🧒 잼민이 모드 — 빌런은 잼민이 패밀리 6종만!
  if (SmokeRoom.nextT <= 0) return;   // startRun에서 예약
  SmokeRoom.nextT -= dt;
  if (SmokeRoom.nextT <= 0) { SmokeRoom.nextT = rnd(35, 55); if (S.mode === 'playing') spawnSmokeVillain(); }
}
function smokeMinorCaught(sv) {
  if (!sv) return;
  const i = SmokeRoom.active.indexOf(sv); if (i >= 0) SmokeRoom.active.splice(i, 1);
  setBubble('smoke_' + sv.id, null);
  // 입구로 쫓아내기 — 기존 퇴장 워커(S.leavers)로 입구까지 걸어가게!
  try {
    const g = sv.group;
    if (g && g.parent) {
      // v6.0.6: 흡연실 문 → 복도 → 로비 → 진짜 정문 순서로만 퇴장 (exitPathFrom 단일 경로)
      const path = exitPathFrom(sv.x, sv.z);
      S.leavers.push({ x: sv.x, z: sv.z, yaw: 0, phase: rnd(0, 6), group: g, refs: g.userData.refs, path: path, leaveSpeed: 2.6, _smokeMinor: true });
      sv.group = null;
    }
  } catch (e) {}
  S.stats.calmed = (S.stats.calmed || 0) + 1;
  S.stats.smokeCalmed = (S.stats.smokeCalmed || 0) + 1;
  S.stats.smokeMinor = (S.stats.smokeMinor || 0) + 1;
  S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo || 0); updateComboHud();
  try { Sound.calmDone(); Sound.coin(); } catch (e) {}
  flash('gold', 0.8);
  spawnFloat('✨ 미성년자 적발! +₩3,000', [sv.x, 1.6, sv.z], '#7dffc4', 1.25);
  toast('🚨 미성년자 흡연 적발! 퇴실 완료! +₩3,000 · 🔥 ' + S.combo + '콤보', 'gold', 2500);
}
function smokeMinorData() {
  const birth = { y: rndInt(2009, 2011), m: rndInt(1, 12), d: rndInt(1, 28) };
  const addr = randomAddress();
  const look = makeKidLookV6();
  const claimedName = pick(SURNAMES) + pick(GIVEN);
  const backDigit = Math.random() < 0.5 ? 3 : 4;
  return { type: 'minor', kid: true, look: look, claimedName: claimedName, idName: claimedName, photoLook: cloneLook(look), birth: birth, idNum: idNumberStr(birth, backDigit), addr: addr.text, seal: addr.seal, region: addr.region, city: addr.city, correctPass: false };
}
function openSmokeMinorID(sv) {
  if (S.mode !== 'playing' || S.modal || !sv) return;
  try { closePosDrawer(); toastRoot.innerHTML = ''; } catch (e) {}
  try { Sound.unlock(); Sound.ui(); } catch (e) {}
  if (!sv._idData) sv._idData = smokeMinorData();
  openIDModal({ data: sv._idData, x: sv.x, z: sv.z, smoke: sv }, 'smoke');
}
function openSmokeVillainModal(sv) {
  if (S.mode !== 'playing' || S.modal || !sv) return;
  if (sv.kind === 'smoke_minor') { openSmokeMinorID(sv); return; }   // v6.0.2 (#15876): 흡연실 미성년자는 신분증 검사 모달로!
  try { closePosDrawer(); toastRoot.innerHTML = ''; } catch (e) {}
  try { Sound.unlock(); Sound.ui(); } catch (e) {}
  if (Vil.timer) { clearTimeout(Vil.timer); Vil.timer = null; }
  Vil.active = true; Vil.done = false; Vil.seat = null; Vil.smoke = sv; Vil.kind = sv.kind; Vil.sneak = false; Vil.mistakes = 0; Vil.taps = 0; Vil.lastTap = 0; Vil.found = false;
  S.modal = 'villain';
  vilSetupNew(sv.kind, sv.vil);
  const def = villainDefOf(sv.vil);
  const res = $('vil-result'); if (res) res.classList.add('hidden');
  const ic = $('vil-icon'); if (ic) ic.textContent = def.icon;
  const nm = $('vil-name'); if (nm) nm.textContent = def.name;
  const st = $('vil-seat'); if (st) st.textContent = '🚬 흡연실';
  if (vilModalEl) vilModalEl.classList.remove('hidden');
}
function smokeTap() {
  if (S.mode !== 'playing' || S.modal) return;
  if (!SmokeRoom.active.length) { toast('🚬 흡연실 — 흡연은 이 유리 부스 안에서만!', '', 1400); return; }
  const sv = SmokeRoom.active[0];
  if (!smokeRoomNear()) { toast('🚬 흡연실 안으로 들어가서 대응하세요! (로비 쪽 문으로 입장)', '', 1500); return; }
  try { Sound.unlock(); Sound.tap(); } catch (e) {}
  if (sv.kind === 'smoke_minor') openSmokeMinorID(sv);
  else openSmokeVillainModal(sv);
}

/* =========================================================
   v6.0: 💨 먼지 쌓임 시스템 — 바닥/해금 책상 옆 먼지 뭉치(최대 3개) · 2탭 청소 +₩1,000 · 청소 알바 자동 정리
   ========================================================= */
const Dust = { seq: 0, timer: 0, max: 3 };
function dustSpotsFree() {
  const out = [];
  for (let i = 0; i < W.seats.length; i++) {
    const st = W.seats[i];
    if (!st || st.locked) continue;
    const cands = [{ x: st.sx, z: st.sz }, { x: st.sx + 0.75, z: st.sz - 0.05 }, { x: st.sx - 0.75, z: st.sz - 0.05 }];
    for (let k = 0; k < cands.length; k++) if (circleFree(cands[k].x, cands[k].z, 0.24)) { out.push(cands[k]); break; }
  }
  [{ x: -1.25, z: 7.4 }, { x: -3.1, z: 6.3 }, { x: -1.9, z: 9.1 }, { x: -4.3, z: 5.2 }, { x: 0.35, z: 8.25 }].forEach(function (p) { if (circleFree(p.x, p.z, 0.24)) out.push(p); });
  return out;
}
function buildDustMesh(d) {
  try {
    const g = new T.Group();
    const mat = lambert(0x9aa2b4);
    const p1 = new T.Mesh(new T.IcosahedronGeometry(0.16, 0), mat); p1.position.set(0, 0.1, 0); p1.scale.set(1.2, 0.65, 1); g.add(p1);
    const p2 = new T.Mesh(new T.IcosahedronGeometry(0.11, 0), mat); p2.position.set(0.16, 0.07, 0.05); p2.scale.set(1.1, 0.6, 1); g.add(p2);
    const p3 = new T.Mesh(new T.IcosahedronGeometry(0.09, 0), mat); p3.position.set(-0.14, 0.06, -0.06); p3.scale.set(1.1, 0.6, 1); g.add(p3);
    addBox(g, 0.08, 0.015, 0.08, 0xd9d2c0, 0.02, 0.03, 0.16);
    g.position.set(d.x, 0.012, d.z);
    g.traverse(function (m) { if (m.isMesh) m.userData.noShadow = true; });
    scene.add(g);
    d.mesh = g;
  } catch (e) { d.mesh = null; }
}
function spawnDust(at) {
  if (S.mode !== 'playing') return null;
  if (S.dust.length >= Dust.max) return null;
  const spots = dustSpotsFree().filter(function (p) { return !S.dust.some(function (d2) { return dist2(d2.x, d2.z, p.x, p.z) < 0.9; }); });
  if (!spots.length) return null;
  const p = at || pick(spots);
  const d = { id: ++Dust.seq, x: p.x, z: p.z, taps: 0, mesh: null };
  buildDustMesh(d);
  S.dust.push(d);
  try { Sound.ui(); } catch (e) {}
  spawnFloat('💨 먼지 뭉치!', [p.x, 0.6, p.z], '#cfd8ff', 1.0);
  return d;
}
function dustClean(d, byTag) {
  const i = S.dust.indexOf(d); if (i < 0) return;
  S.dust.splice(i, 1);
  try { if (d.mesh && d.mesh.parent) d.mesh.parent.remove(d.mesh); } catch (e) {}
  setBubble('dust_' + d.id, null);
  S.stats.dustCleaned = (S.stats.dustCleaned || 0) + 1;
  S.stats.dustBonus = (S.stats.dustBonus || 0) + 1000;
  if (byTag) S.stats.staffDust = (S.stats.staffDust || 0) + 1;
  S.tips += (byTag ? 0 : 1000);   // 알바가 직접 청소하면 즉시 +₩1,000 (직원이 자동 청소한 건 정산표 수당으로)
  try { Sound.clean(); Sound.coin(); } catch (e) {}
  flash('green', 0.35);
  spawnFloat('✨ 먼지 청소 완료! +₩1,000', [d.x, 0.8, d.z], '#7dffc4', 1.15);
  toast((byTag ? '🤖 ' + byTag + ' 먼지 청소! ' : '🧹 먼지 청소 완료! ') + '청소 수당 +₩1,000', 'good', 1300);
  if (!byTag) updateMoneyHud();
}
function dustTap(d) {
  if (S.mode !== 'playing' || S.modal || !d) return;
  if (S.dust.indexOf(d) < 0) return;
  if (albaDist(d.x, d.z) > 1.35) { toast('💨 먼지 뭉치에게 가까이 가서 청소하세요!', '', 1100); return; }
  d.taps++;
  try { Sound.unlock(); Sound.pour(); } catch (e) {}
  if (d.taps >= 2) dustClean(d, null);
  else { spawnFloat('🧹 먼지 청소! (1/2)', [d.x, 0.5, d.z], '#ffe14d', 0.9); toast('🧹 먼지 청소 한 번 더! (1/2)', '', 900); }
}
function updateDust(dt) {
  if (!S.dust) return;
  if (S.dust.length < Dust.max) {
    if (Dust.timer <= 0) Dust.timer = rnd(18, 30);
    Dust.timer -= dt;
    if (Dust.timer <= 0) { Dust.timer = rnd(22, 36); spawnDust(); }
  }
}

/* 프레임마다 — 모달이 열려 있는 동안 타이밍 바늘만 진행 (월드 시간은 정지) */
function updateVillainMini(dt) {
  if (!Vil.active || Vil.done) return;
  if (Vil.kind === 'game_tilt' || Vil.kind === 'running_kid' || Vil.kind === 'kid_block' || Vil.kind === 'teen_fight') {
    const sp = 0.48 + (Vil.hits || 0) * 0.12;
    Vil.needle += Vil.ndir * sp * dt;
    if (Vil.needle > 1) { Vil.needle = 1; Vil.ndir = -1; }
    if (Vil.needle < 0) { Vil.needle = 0; Vil.ndir = 1; }
    const n = $(Vil.kind === 'game_tilt' ? 'vt-needle' : (Vil.kind === 'running_kid' ? 'vk-needle' : 'vn-needle'));
    if (n) n.style.left = (Vil.needle * 100).toFixed(1) + '%';
  }
  if ((Vil.kind === 'adult_tab' || Vil.kind === 'bj_weird') && Vil.taps > 0 && performance.now() - Vil.lastTap > 1600) {
    Vil.taps = 0;
    const dots = document.querySelectorAll('#va-dots i');
    for (let i = 0; i < dots.length; i++) dots[i].classList.remove('on');
    if (!Vil.done) vilHint('연속이 끊겼다! 방송 종료를 처음부터 3번 연속으로!');
  }
}

/* =========================================================
   입력 (탭 레이캐스트 · 조이스틱 · 키보드 · 드래그 카메라)
   ========================================================= */
const raycaster = new T.Raycaster();
const ndc = new T.Vector2();
const floorPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
const stageEl = $('stage');
let dragInfo = null;

function pruneHitTargets() {
  W.hitTargets = W.hitTargets.filter((o) => {
    let p = o;
    while (p.parent) p = p.parent;
    return p === scene;
  });
}
/* ---- v5.2: 탭 리플·클릭 이동 완전 제거 (함수는 호환용으로 남기되 아무 일도 하지 않음) ---- */
const rippleLayer = null;
function spawnRipple() { /* v5.2: 탭 리플 제거 */ }
function tapFloorPoint() { /* v5.2: 바닥 클릭 이동 제거 — 알바는 조이스틱으로만 이동 */ }

/* ---- v5.2: 가까이서만? 직접 상호작용 — 거리·위치 판정 헬퍼 ---- */
function albaDist(x, z) { return Math.hypot(alba.x - x, alba.z - z); }
function nearStove() { return alba.x > -5.25 && alba.x < -3.55 && alba.z > 1.15 && alba.z < 6.05; }
function nearMonitor() { return alba.x > -5.25 && alba.x < -3.45 && alba.z > 1.15 && alba.z < 4.95; }
function nearTray() { return albaDist(L.trayStand.x, L.trayStand.z) < 1.38; }
function nearGuest(g) { return g && albaDist(g.x, g.z) < INTERACT_R + 0.3; }
function nearKiosk() { return albaDist(L.kioskRoute.x, L.kioskRoute.z) < 1.4; }
// 좌석 하나에서 지금 바로 할 수 있는 상호작용(가까울 때만) — 상황 버튼·탭·버블 공용
function seatCandidate(seat) {
  if (!seat || seat.locked) return null;
  const c = seat.customer;
  const vk0 = c && c.villain ? c.villain.kind : null;
  const freeV = (vk0 === 'kid_hide' || vk0 === 'kid_bother' || vk0 === 'kid_block');   // v6.0: 실제 위치 기준
  const d = freeV ? albaDist(c.x, c.z) : albaDist(seat.sx, seat.sz);
  if (d > INTERACT_R + (freeV ? 0.2 : 0)) return null;
  if (c && c.villain) {
    if (c.villain.kind === 'running_kid') return null;   // 잼민이는 뛰는 위치 기준(computeContextAction에서 별도 처리)
    const vdef = villainDefOf(c.villain);
    return { kind: 'villain', pri: 0, ico: vdef.icon, lbl: '대응!', sub: vdef.short, fn: function () { openVillainModal(seat); } };
  }
  if (c && c.angry) return { kind: 'calm', pri: 0, ico: '🥤', lbl: '진정!', sub: (c.angry.gauge || 0) + '/3 콕콕', fn: function () { alba.calmSeatId = seat.id; calmTap(seat); } };
  const qcps = (typeof seatQueuedComplaints === 'function') ? seatQueuedComplaints(seat) : (seat.complaint ? [seat.complaint] : []);
  if (qcps.length) {
    const cp = qcps[0];
    return { kind: 'repair', pri: 1, ico: '🛠️', lbl: '수리', sub: cp.icon + ' ' + (cp.type === 'lag' ? '재부팅' : cp.type === 'gear' ? '장비교체' : cp.type === 'air' ? '에어컨' : cp.type === 'noise' ? '소음주의' : '고장조치'), fn: function () { openRepairModal(seat, cp); } };
  }
  if (c && c.check && !c.check.done) return { kind: 'check', pri: 2, ico: '🪪', lbl: '신분증', sub: seat.id + '번 · ' + Math.ceil(c.check.t) + '초', fn: function () { openIDModal(c, 'seat'); } };
  if (carryCount() > 0) {
    const o = findCarriedForSeat(seat);
    if (o) return { kind: 'deliver', pri: 3, ico: '🍽️', lbl: '서빙', sub: o.item.icon + ' ' + o.item.name + ' → ' + seat.id + '번 (' + carryCount() + '/' + CARRY_MAX + ')', fn: function () { doDeliver(seat, o); } };
  }
  if (seat.state === 'dirty') return { kind: 'clean', pri: 4, ico: '🧹', lbl: '청소', sub: seat.id + '번 자리', fn: function () { doClean(seat); } };
  return null;
}
function handleTap(cx, cy) {
  if (S.mode !== 'playing' || S.modal) return;
  if (R2D.active) { handleTap2D(cx, cy); return; }
  pruneHitTargets();
  const rect = canvasEl.getBoundingClientRect();
  ndc.x = ((cx - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((cy - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(W.hitTargets, false);
  if (hits.length) {
    const it = hits[0].object.userData.interact;
    if (it) {
      if (it.kind === 'seat') { seatTap(S.seats[it.seatId - 1]); return; }
      if (it.kind === 'guest') {
        const g = S.guests.find((x) => x.id === it.guestId);
        if (g) guestTap(g);
        return;
      }
      if (it.kind === 'station') { stationTap(); return; }
      if (it.kind === 'door') { doorTap(); return; }
      if (it.kind === 'kiosk') { kioskTap(); return; }
      if (it.kind === 'counter' || it.kind === 'pos') { counterTap(); return; }
      if (it.kind === 'smoke') { smokeTap(); return; }
    }
  }
  // v5.2: 빈 바닥 탭 → 아무 일도 없음! (클릭 이동·리플 완전 제거 — 오직 조이스틱으로만 이동)
}
function doorTap() {
  if (S.mode !== 'playing' || S.modal) return;
  for (let i = 0; i < S.guests.length; i++) {
    const g = S.guests[i];
    if (g.state === 'waiting' && nearGuest(g)) { try { Sound.tap(); } catch (e) {} openIDModal(g, 'door'); return; }
  }
  toast(S.night ? '🚪 출입문 — 야간엔 신규 손님 신분증 검사 필수!' : '🚪 출입문 — 21:59까지는 자유입장!', '', 1200);
}
function kioskTap() {
  if (S.mode !== 'playing' || S.modal) return;
  if (!nearKiosk()) { toast('💳 키오스크 앞으로 걸어가세요!', '', 1000); return; }
  try { Sound.tap(); Sound.coin(); } catch (e) {}
  spawnFloat('💳 무인 결제 키오스크 · 1시간 1,500원!', [alba.x, 1.62, alba.z], '#7dffc4', 1.1);
  toast('💳 키오스크: 요금 충전 · 시간 선택 · 카드 결제 OK!', 'good', 1200);
}
function counterTap() {
  if (S.mode !== 'playing' || S.modal) return;
  if (!nearMonitor()) { toast('📋 조리실 안쪽 모니터 앞으로 가까이 가세요!', '', 1100); return; }
  try { Sound.tap(); } catch (e) {}
  if (posDrawerIsOpen()) closePosDrawer(); else openPosDrawer();
}
stageEl.addEventListener('pointerdown', function (e) {
  if (S.mode !== 'playing' || S.modal) return;
  Sound.unlock();
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  dragInfo = { id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), moved: false };
  try { stageEl.setPointerCapture(e.pointerId); } catch (err) {}
});
stageEl.addEventListener('pointermove', function (e) {
  if (!dragInfo || e.pointerId !== dragInfo.id) return;
  const dx = e.clientX - dragInfo.lx, dy = e.clientY - dragInfo.ly;
  dragInfo.lx = e.clientX; dragInfo.ly = e.clientY;
  const total = Math.hypot(e.clientX - dragInfo.x0, e.clientY - dragInfo.y0);
  if (!dragInfo.moved && total > 10) dragInfo.moved = true;
  if (joy.active && joy.pid === e.pointerId) return;   // v5.3: 동적 조이스틱 드래그 중엔 카메라 패닝 안 함
  if (dragInfo.moved) {
    // v4: 빈 공간 드래그 = 매장 패닝 (카메라 추적 잠시 풀고 시점 이동)
    if (cam.mode === 'overview') { cam.mode = 'follow'; refreshViewBtn(); }
    cam.manual = true;
    const k = cam.dist * 0.00055;
    cam.tx = clamp(cam.tx - dx * k, -5.6, 5.6);
    cam.tz = clamp(cam.tz - dy * k * 1.7, -8.8, 9.8);
    updateCamera();
  }
});
function endStagePointer(e) {
  if (!dragInfo || e.pointerId !== dragInfo.id) return;
  const d = dragInfo;
  dragInfo = null;
  const dt = performance.now() - d.t;
  if ((joy._tapGuardAt && performance.now() - joy._tapGuardAt < 80 && joy._tapGuardPid === e.pointerId && joy._tapGuardMoved) || (joy.active && joy.pid === e.pointerId && joy.moved >= JOY_DRAG_PX)) return;   // v5.3: 조이스틱 드래그는 탭이 아님
  if (!d.moved && dt < 700) handleTap(e.clientX, e.clientY);
}
stageEl.addEventListener('pointerup', endStagePointer);
stageEl.addEventListener('pointercancel', function (e) { if (dragInfo && e.pointerId === dragInfo.id) dragInfo = null; });

// 키보드
const keys = {};
window.addEventListener('keydown', function (e) {
  const k = e.key.toLowerCase();
  if (k === 'arrowup' || k === 'arrowdown' || k === 'arrowleft' || k === 'arrowright' || k === ' ') e.preventDefault();
  keys[k] = true;
  if (k === 'm') toggleMute();
  if (k === 'enter' && S.mode === 'title') { const b = $('btn-start'); if (b) b.click(); }
  // v5.2: 데스크톱 보조 — E/스페이스로 상황 버튼 실행
  if ((k === 'e' || k === ' ') && !e.repeat && S.mode === 'playing' && !S.modal) actionClick();
});
window.addEventListener('keyup', function (e) { keys[e.key.toLowerCase()] = false; });
function keyVector() {
  let x = 0, z = 0;
  if (keys['a'] || keys['arrowleft']) x -= 1;
  if (keys['d'] || keys['arrowright']) x += 1;
  if (keys['w'] || keys['arrowup']) z -= 1;
  if (keys['s'] || keys['arrowdown']) z += 1;
  return { x: x, z: z };
}
/* =========================================================
   v5.4: 화면 완전 고정 (모바일/iOS Safari) — "조이스틱 할 때마다 사이트 화면이 움직인다" 해결
   - 캔버스·조이스틱 드래그 중 Safari 가 페이지를 스크롤/바운스/핀치줌하는 현상 원천 차단.
   - touchmove 는 "실제로 스크롤 가능한 모달/드로어 내부"에서만 통과, 그 외 전부 preventDefault.
   - gesturestart/change/end(핀치줌) · dblclick(더블탭 확대) · contextmenu(롱프레스) 차단.
   - 혹시라도 문서가 밀리면 즉시 (0,0)으로 되돌리는 스크롤 가드.
   ========================================================= */
(function initScreenLock() {
  // 실제로 스크롤이 가능한 곳: 모달/타이틀 스크린(.screen/.modal)과 POS 드로어 리스트(.posd-list)뿐
  const SCROLLABLE_SEL = '.screen, .modal, .posd-list';
  const NO_SCROLL_SEL = '#joy, #joy-base, #joy-knob, #gl, #gl2d, #stage, .cook-btn, #btn-hold, .rp-btn.hold, .rp-power';
  const allowed = new Set();
  const stats = { prevented: 0, allowed: 0, gestures: 0, resets: 0 };
  try { window.__pcLockStats = stats; } catch (e) {}
  function targetEl(t) {
    if (!t) return null;
    if (t.nodeType === 3) t = t.parentElement;
    return (t && t.nodeType === 1) ? t : null;
  }
  function scrollableOf(t) {
    let el = targetEl(t);
    if (!el) return null;
    try { if (el.closest && el.closest(NO_SCROLL_SEL)) return null; } catch (e) {}
    while (el && el !== document.body && el !== document.documentElement) {
      if (el.nodeType === 1 && el.matches && el.matches(SCROLLABLE_SEL)) {
        try {
          const cs = window.getComputedStyle(el);
          const oy = cs.overflowY || cs.overflow;
          if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) return el;
        } catch (e) {}
      }
      el = el.parentElement;
    }
    return null;
  }
  function lockScroll() {
    try {
      if (window.scrollX !== 0 || window.scrollY !== 0) { window.scrollTo(0, 0); stats.resets++; }
      const de = document.documentElement;
      if (de && de.scrollTop) de.scrollTop = 0;
      const b = document.body;
      if (b && b.scrollTop) b.scrollTop = 0;
    } catch (e) {}
  }
  document.addEventListener('touchstart', function (e) {
    const ts = e.changedTouches || [];
    for (let i = 0; i < ts.length; i++) {
      const t = ts[i];
      if (scrollableOf(t.target || e.target)) { allowed.add(t.identifier); stats.allowed++; }
      else allowed.delete(t.identifier);
    }
    if (e.touches && e.touches.length > 1 && e.cancelable) { try { e.preventDefault(); } catch (err) {} }
  }, { passive: false, capture: true });
  document.addEventListener('touchmove', function (e) {
    // 두 손가락 이상 = 핀치줌 → 언제나 차단
    if (e.touches && e.touches.length > 1) {
      if (e.cancelable) { try { e.preventDefault(); } catch (err) {} stats.prevented++; }
      return;
    }
    let block = false;
    const ts = e.changedTouches || [];
    for (let i = 0; i < ts.length; i++) {
      const t = ts[i];
      if (allowed.has(t.identifier) && scrollableOf(t.target || e.target)) continue;
      block = true;
    }
    if (block && e.cancelable) {
      try { e.preventDefault(); } catch (err) {}
      stats.prevented++;
    }
  }, { passive: false, capture: true });
  function clearTouch(e) {
    const ts = (e && e.changedTouches) || [];
    for (let i = 0; i < ts.length; i++) allowed.delete(ts[i].identifier);
    if (!e || !e.touches || e.touches.length === 0) allowed.clear();
  }
  document.addEventListener('touchend', clearTouch, { passive: true, capture: true });
  document.addEventListener('touchcancel', clearTouch, { passive: true, capture: true });
  // iOS Safari 핀치줌 제스처 전면 차단
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (n) {
    document.addEventListener(n, function (e) { stats.gestures++; if (e.cancelable) { try { e.preventDefault(); } catch (err) {} } }, { passive: false, capture: true });
    window.addEventListener(n, function (e) { if (e.cancelable) { try { e.preventDefault(); } catch (err) {} } }, { passive: false });
  });
  // iOS 더블탭 확대 · 롱프레스 콜아웃/메뉴 차단
  document.addEventListener('dblclick', function (e) { if (e.cancelable) { try { e.preventDefault(); } catch (err) {} } }, { passive: false, capture: true });
  document.addEventListener('contextmenu', function (e) { if (e.cancelable) { try { e.preventDefault(); } catch (err) {} } }, { passive: false, capture: true });
  // 스크롤 가드: 문서가 조금이라도 밀리면 즉시 제자리로
  window.addEventListener('scroll', lockScroll, { passive: true });
  window.addEventListener('resize', lockScroll);
  window.addEventListener('orientationchange', lockScroll);
  window.addEventListener('pageshow', lockScroll);
  try {
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', lockScroll);
      window.visualViewport.addEventListener('scroll', lockScroll);
    }
  } catch (e) {}
})();

/* ---- v5.3: 로블록스 모바일 스타일 동적 플로팅 조이스틱 (Dynamic Thumbstick)
   - 평소(유휴): 완전히 숨김(opacity 0 · pointer-events none) → 화면이 깔끔!
   - 캔버스(플레이 영역) 아무 곳이나 누르고 7px 이상 드래그하는 순간, 누른 최초 좌표(origin)에
     조이스틱 베이스가 생성되어 표시되고 노브가 손가락을 따라 부드럽게 움직인다(최대 반경 JOY_RADIUS 클램프)
   - 짧은 탭(드래그 없음): 조이스틱 안 뜨고 이동 0 (기존 탭 상호작용은 그대로)
   - 멀티터치: 활성 pointerId만 추적, 다른 손가락은 무시
   - pointerup / pointercancel / blur / visibilitychange / 모달 열림 → 즉시 중립 + 숨김
   - 벡터: 화면 오른쪽 = +X, 화면 아래 = +Z (카메라 시선과 100% 일치) ---- */
let joyEnabled = true;   // v5.3: 동적 조이스틱 항상 ON (호환용 플래그)
const JOY_RADIUS = 46;   // 동적 베이스 반경(px) — 노브 최대 이동 거리
const JOY_DRAG_PX = 7;   // 이만큼(px) 드래그하면 그 자리에 조이스틱 베이스 생성
const joy = { el: null, base: null, knob: null, active: false, shown: false, pid: null, touchId: null, x: 0, y: 0, ox: 0, oy: 0, moved: 0 };
function joyHide() {
  joy.shown = false;
  try { if (joy.el) joy.el.classList.remove('active'); } catch (e) {}
  try { if (joy.knob) joy.knob.style.transform = 'translate(0px,0px)'; } catch (e) {}
}
function joyReset() {
  joy.active = false; joy.shown = false; joy.pid = null; joy.touchId = null; joy.x = 0; joy.y = 0; joy.moved = 0;
  joyHide();
}
function applyJoyUi() {
  // v5.3: 조이스틱은 평소 완전히 숨김 — 플레이 중 캔버스를 누르고 드래그하는 순간 그 자리에 나타난다!
  const show = S.mode === 'playing';
  const jEl = $('joy');
  if (jEl) jEl.classList.toggle('hidden', !show);
  if (!show) joyReset();
}
function setJoyEnabled() { joyEnabled = true; applyJoyUi(); }   // 호환용
function toggleJoySetting(e) { try { if (e && e.cancelable && e.preventDefault) e.preventDefault(); } catch (err) {} }
(function initJoy() {
  joy.el = $('joy'); joy.base = $('joy-base'); joy.knob = $('joy-knob');
  if (!joy.el || !joy.base) return;
  function canJoy() { return joyEnabled && S.mode === 'playing' && !S.modal; }
  function isUiTarget(t) {
    if (!t || !t.closest) return false;
    return !!t.closest('button, a, input, textarea, select, #hud, #side-btns, #pos-bar, #pos-drawer, #controls, #ctx-btn, .modal, #title-screen, .screen, #toasts, #curfew-banner, .bubble, #joy');
  }
  function joyShowAt(ox, oy) {
    joy.ox = ox; joy.oy = oy;
    if (joy.el) { joy.el.style.left = ox + 'px'; joy.el.style.top = oy + 'px'; joy.el.classList.add('active'); }
    joy.shown = true;
    if (joy.knob) joy.knob.style.transform = 'translate(0px,0px)';
  }
  function setFromPoint(cx0, cy0) {
    let dx = cx0 - joy.ox, dy = cy0 - joy.oy;
    const len = Math.hypot(dx, dy);
    if (len > JOY_RADIUS) { dx = dx / len * JOY_RADIUS; dy = dy / len * JOY_RADIUS; }
    joy.x = dx / JOY_RADIUS; joy.y = dy / JOY_RADIUS;
    if (joy.knob) joy.knob.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
  }
  function stopEv(e) { try { if (e && e.cancelable && e.preventDefault) e.preventDefault(); } catch (err) {} }
  function startJoy(pid, x0, y0, touchId) {
    joy.active = true; joy.pid = pid; joy.touchId = (touchId === undefined ? null : touchId);
    joy.x = 0; joy.y = 0; joy.moved = 0; joy.ox = x0; joy.oy = y0; joy.shown = false;
    try { Sound.unlock(); } catch (err) {}
  }
  function moveJoy(x0, y0) {
    if (!joy.active) return;
    joy.moved = Math.max(joy.moved, Math.hypot(x0 - joy.ox, y0 - joy.oy));
    if (!joy.shown) {
      if (joy.moved < JOY_DRAG_PX) return;     // 짧은 탭은 조이스틱 안 띄움 (이동 0)
      joyShowAt(joy.ox, joy.oy);
    }
    setFromPoint(x0, y0);
  }
  if (window.PointerEvent) {
    window.addEventListener('pointerdown', function (e) {
      if (!canJoy()) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (joy.active) return;                    // 멀티터치: 먼저 잡은 손가락만 추적
      if (isUiTarget(e.target)) return;
      startJoy(e.pointerId, e.clientX, e.clientY);
    }, { passive: true, capture: true });
    window.addEventListener('pointermove', function (e) {
      if (!joy.active || e.pointerId !== joy.pid) return;
      stopEv(e);   // v5.4: 조이스틱 생성 전(7px 드래그 구간)부터 항상 기본동작(스크롤·바운스) 차단
      moveJoy(e.clientX, e.clientY);
    }, { passive: false, capture: true });
    window.addEventListener('pointerup', function (e) {
      if (!joy.active || e.pointerId !== joy.pid) return;
      joy._tapGuardPid = e.pointerId; joy._tapGuardAt = performance.now(); joy._tapGuardMoved = joy.shown || joy.moved >= JOY_DRAG_PX;
      joyReset();
    }, { passive: true, capture: true });
    window.addEventListener('pointercancel', function (e) {
      if (!joy.active || e.pointerId !== joy.pid) return;
      joyReset();
    }, { passive: true, capture: true });
  } else {
    // 구형 WebView 폴백: touch 이벤트 단일 처리
    window.addEventListener('touchstart', function (e) {
      if (!canJoy()) return;
      if (joy.active) return;
      const t = e.changedTouches && e.changedTouches[0]; if (!t) return;
      if (isUiTarget(t.target || e.target)) return;
      startJoy(t.identifier, t.clientX, t.clientY, t.identifier);
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (!joy.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === joy.touchId) { stopEv(e); moveJoy(t.clientX, t.clientY); return; }   // v5.4: 항상 차단
      }
    }, { passive: false });
    window.addEventListener('touchend', function (e) {
      if (!joy.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === joy.touchId) { joyReset(); return; }
    }, { passive: true });
    window.addEventListener('touchcancel', function (e) {
      if (!joy.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === joy.touchId) { joyReset(); return; }
    }, { passive: true });
  }
  window.addEventListener('blur', function () { joyReset(); });
  window.addEventListener('pagehide', function () { joyReset(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) joyReset(); });
  window.addEventListener('contextmenu', function (e) { if (joy.shown) stopEv(e); });
})();
function getMoveVector() {
  // v5.2: 조이스틱 우선(속도 비례) → 없으면 데스크톱 키보드(WASD/방향키)
  if (joy.active) {
    const m = Math.hypot(joy.x, joy.y);
    if (m > 0.14) {
      const k = clamp((m - 0.08) / 0.9, 0.22, 1);
      return { x: joy.x / m, z: joy.y / m, mag: k };
    }
    return { x: 0, z: 0, mag: 0 };
  }
  const k = keyVector();
  const mag = Math.hypot(k.x, k.z);
  return { x: k.x, z: k.z, mag: Math.min(1.4, mag) };
}
function manualMoveAlba(mv, dt) {
  if (alba.plan.length || alba.actT > 0) { albaCancel(); alba.calmSeatId = null; }
  alba.surpriseT = 0;
  cam.manual = false;
  const len = Math.hypot(mv.x, mv.z) || 1;
  const nx = mv.x / len, nz = mv.z / len;
  const sp = alba.speed * ((S.boostT > 0) ? 1.35 : 1) * Math.min(1, mv.mag) * dt;   // v6.0: ⚡ 부스터 이동속도 +35%
  // v5.3: 원-대-사각형(Circle vs AABB) push-out + 서브스텝 — 책상·가구·벽에 절대 파고들지 않고 미끄러지듯 이동!
  const x0 = alba.x, z0 = alba.z;
  const res = moveCircle(x0, z0, nx * sp, nz * sp, PLAYER_R);
  alba.x = res.x; alba.z = res.z;
  const mvx = alba.x - x0, mvz = alba.z - z0;
  const moved = Math.hypot(mvx, mvz);
  const faceX = moved > 0.0008 ? mvx : nx, faceZ = moved > 0.0008 ? mvz : nz;
  alba.yaw = Math.atan2(faceX, faceZ);
  alba.group.rotation.y = angleLerp(alba.group.rotation.y, alba.yaw, dt * 14);
  alba.moving = moved > 0.0008;
  const refs = alba.refs;
  if (moved > 0.0008) {
    alba.walkT += dt * 11;
    const sw = Math.sin(alba.walkT);
    refs.legL.rotation.x = sw * 0.72; refs.legR.rotation.x = -sw * 0.72;
    if (carryCount() > 0) { refs.armR.rotation.x = -2.35; refs.armL.rotation.x = -sw * 0.45; }   // v6.0: 🍽️ 쟁반 멀티 서빙
    else { refs.armL.rotation.x = -sw * 0.66; refs.armR.rotation.x = sw * 0.66; }
    alba.group.position.set(alba.x, Math.abs(Math.sin(alba.walkT)) * 0.045, alba.z);
    if (sw > 0.96 || sw < -0.96) {
      if (!alba._stepSndAt || performance.now() - alba._stepSndAt > 260) {
        alba._stepSndAt = performance.now();
        Sound.step();
      }
    }
  } else {
    // 벽에 막혀 제자리 — 걷기 모션만 살짝 멈춤
    refs.legL.rotation.x = lerp(refs.legL.rotation.x, 0, dt * 14);
    refs.legR.rotation.x = lerp(refs.legR.rotation.x, 0, dt * 14);
    alba.group.position.set(alba.x, 0, alba.z);
  }
}

// v5.2: 우하단 상황별 큰 상호작용 버튼 (#ctx-btn) — 가까이 가면 뜨는 원터치 액션
let ctxAction = null;
let _ctxSig = '';
const ctxBtn = $('ctx-btn');
function computeContextAction() {
  // 0) v5.5.1: 뛰어다니는 잼민이 — 가까이 가면 🛑 제지! 버튼이 최우선으로 뜬다 (22시 이후 몰래 잼민이는 '🛑 퇴실! 몰래 잼민이!')
  for (let ki = 0; ki < W.seats.length; ki++) {
    const kst = W.seats[ki], kc = kst.customer;
    if (kc && kc.villain && kc.villain.kind === 'running_kid' && kc.villain.state === 'active' && albaDist(kc.x, kc.z) <= INTERACT_R + 0.25) {
      if (kc.villain.sneak) return { kind: 'villain', pri: 0, ico: '🛑', lbl: '퇴실!', sub: '몰래 잼민이!', fn: function () { openVillainModal(kst); } };
      return { kind: 'villain', pri: 0, ico: '🛑', lbl: '제지!', sub: '잼민이 질주 중!', fn: function () { openVillainModal(kst); } };
    }
  }
  // 0.5) v6.0: 🚬 흡연실 빌런 — 부스 안/근처면 최우선 대응!
  try {
    if (SmokeRoom.active.length && smokeRoomNear()) {
      const sv = SmokeRoom.active[0], sd = villainDefOf(sv.vil);
      return { kind: 'villain', pri: 0, ico: sd.icon, lbl: '대응!', sub: '🚬 흡연실 ' + sd.short, fn: function () { openSmokeVillainModal(sv); } };
    }
  } catch (e) {}
  // 1) 좌석 — 민원 수리 > 빌런/진정 > 신분증 > 서빙 > 청소 (가장 급한 것 우선, 같으면 가까운 것)
  let best = null, bestD = 1e9;
  for (let i = 0; i < W.seats.length; i++) {
    const seat = W.seats[i];
    const cnd = seatCandidate(seat);
    if (!cnd) continue;
    const d = albaDist(seat.sx, seat.sz);
    if (!best || cnd.pri < best.pri || (cnd.pri === best.pri && d < bestD)) { best = cnd; bestD = d; }
  }
  if (best) return best;
  // 1.5) v6.0: 💨 가까운 먼지 뭉치 청소 (2탭 · +₩1,000)
  try {
    if (S.dust) for (let di = 0; di < S.dust.length; di++) {
      const dd = S.dust[di];
      if (albaDist(dd.x, dd.z) <= 1.28) {
        return { kind: 'dust', pri: 2, ico: '🧹', lbl: '먼지 청소', sub: (dd.taps > 0 ? '한 번 더!' : '2탭') + ' · +₩1,000', fn: (function (dd2) { return function () { dustTap(dd2); }; })(dd) };
      }
    }
  } catch (e) {}
  // 2) 완성 트레이 픽업 (v6.0: 🍽️ 쟁반에 최대 4개까지 — 자리 남으면 계속 담기!)
  if (carryCount() < CARRY_MAX && nearTray()) {
    for (let i = 0; i < S.orders.length; i++) {
      const o = S.orders[i];
      if (o.status === 'ready') return { kind: 'pickup', pri: 1, ico: '🍽️', lbl: '픽업', sub: o.item.icon + ' ' + o.seatId + '번 ' + o.item.name + ' (' + (carryCount() + 1) + '/' + CARRY_MAX + ')', fn: function () { try { Sound.tap(); } catch (e) {} doPickup(o); } };
    }
  }
  // 3) 조리실 가스레인지 앞 — 대기 주문 조리
  if (nearStove()) {
    const q = queuedOrders();
    const busy = S.orders.filter(function (o) { return o.status === 'cooking' || o.status === 'ready'; }).length;
    if (q.length && freeBurner() >= 0 && busy < 3) {
      const order = q.find(function (o) { return o.id === S.cookPick; }) || q[0];
      return { kind: 'cook', pri: 2, ico: '🍳', lbl: '조리', sub: order.item.icon + ' ' + order.seatId + '번 ' + order.item.name, fn: function () { doStartCook(order); } };
    }
  }
  // 4) 문 앞 대기 손님 — 야간 신분증 검사
  for (let i = 0; i < S.guests.length; i++) {
    const g = S.guests[i];
    if (g.state === 'waiting' && nearGuest(g)) return { kind: 'check', pri: 2, ico: '🪪', lbl: '신분증', sub: '입구 손님 검사', fn: function () { try { Sound.tap(); } catch (e) {} openIDModal(g, 'door'); } };
  }
  // 5) 조리실 안쪽 모니터 카운터 — 카운터 POS
  if (nearMonitor()) return { kind: 'pos', pri: 5, ico: '📋', lbl: 'POS', sub: '주문·민원 ' + posQueue().length + '건', fn: function () { if (posDrawerIsOpen()) closePosDrawer(); else openPosDrawer(); } };
  // 6) 시간계산 키오스크
  if (nearKiosk()) return { kind: 'kiosk', pri: 6, ico: '💳', lbl: '키오스크', sub: '요금 충전', fn: function () { kioskTap(); } };
  return null;
}
function updateActionButton() {
  if (!ctxBtn) return;
  const a = computeContextAction();
  ctxAction = a;
  if (!a) {
    if (!ctxBtn.classList.contains('hidden')) ctxBtn.classList.add('hidden');
    _ctxSig = '';
    return;
  }
  if (a.kind === 'calm' && a.seat) alba.calmSeatId = a.seat.id;
  if (ctxBtn.classList.contains('hidden')) ctxBtn.classList.remove('hidden');
  const sig = a.ico + '|' + a.lbl + '|' + a.sub + '|' + (a.kind || '');
  if (sig !== _ctxSig) {
    _ctxSig = sig;
    const ic = $('ctx-ico'), lb = $('ctx-lbl'), sb = $('ctx-sub');
    if (ic) ic.textContent = a.ico;
    if (lb) lb.textContent = a.lbl;
    if (sb) sb.textContent = a.sub;
    ctxBtn.setAttribute('data-kind', a.kind || '');
  }
}
function hideActionBtn() {
  ctxAction = null; _ctxSig = '';
  try { if (ctxBtn) ctxBtn.classList.add('hidden'); } catch (e) {}
}
function actionClick(e) {
  if (e) { try { e.preventDefault(); e.stopPropagation(); } catch (err) {} }
  if (S.mode !== 'playing' || S.modal) return;
  const a = ctxAction || computeContextAction();
  if (!a) return;
  try { Sound.unlock(); } catch (err) {}
  try { a.fn(); } catch (err) { bootErrors.push('ctx:' + (err && err.message)); }
}
if (ctxBtn) ctxBtn.addEventListener('pointerdown', actionClick, { passive: false });

/* =========================================================
   버튼 핸들러 — iOS WebView 터치/오디오 예외에도 절대 죽지 않게
   ========================================================= */
function bindTapButton(el, fn) {
  if (!el) return;
  let last = 0;
  function fire(e) {
    const now = Date.now();
    if (now - last < 350) return;
    last = now;
    try { fn(e); } catch (err) { bootErrors.push('btn:' + (err && err.message)); showErr(err && err.message ? err.message : String(err)); }
  }
  el.addEventListener('click', fire);
  el.addEventListener('touchend', function (e) {
    try { if (e.cancelable && e.preventDefault) e.preventDefault(); } catch (err) {}
    fire(e);
  }, { passive: false });
}
let startLatchAt = 0;
/* v6.0.8: 🔓 로그인은 선택! — v6.0.6의 필수 로그인 게이트(withLoginGate)를 제거했다. 게스트도 ▶ 출근하기를 누르면 차단 없이 바로 시작!
   단, 비로그인 게스트가 이 세션에서 처음 출근할 때만 가벼운 데이터 삭제 위험 경고 모달(#guest-start-modal)을 1회 띄운다.
   [로그인하고 저장하기] → 기존 로그인 모달(#auth-modal) → 로그인 완료 시 바로 출근 · [⚠️ 경고 알고 그대로 시작] → 즉시 출근. */
function isLoggedInNow() {
  try { return !!(typeof PCBANG !== 'undefined' && PCBANG && typeof PCBANG.isLoggedIn === 'function' && PCBANG.isLoggedIn()); } catch (e) { return false; }
}
function guestWarnSeen() {
  try {
    if (localStorage.getItem('pcbang_guest_warn_noshow') === '1') return true;   // '다시 보지 않기' 체크
    if (sessionStorage.getItem('pcbang_guest_warn_seen') === '1') return true;   // 세션당 1회
  } catch (e) {}
  return false;
}
function markGuestWarnSeen(persist) {
  try { sessionStorage.setItem('pcbang_guest_warn_seen', '1'); } catch (e) {}
  if (persist) { try { localStorage.setItem('pcbang_guest_warn_noshow', '1'); } catch (e) {} }
}
let guestStartCb = null;
function closeGuestStartModal() {
  const m = $('guest-start-modal'); if (m) m.classList.add('hidden');
  if (S.modal === 'guest-start') S.modal = null;
}
function showGuestStartWarning(fn) {
  const m = $('guest-start-modal');
  if (!m) { fn(); return; }
  guestStartCb = (typeof fn === 'function') ? fn : null;
  S.modal = 'guest-start';
  try { const cb = $('gs-noshow'); if (cb) cb.checked = false; } catch (e) {}
  m.classList.remove('hidden');
  try { Sound.unlock(); Sound.ui(); } catch (e) {}
}
function safeStart(e) {
  try { if (e && e.cancelable && e.preventDefault) e.preventDefault(); } catch (err) {}
  try { if (e && e.stopPropagation) e.stopPropagation(); } catch (err) {}
  const now = Date.now();
  if (now - startLatchAt < 450) return;
  if (S.mode === 'playing') return;
  startLatchAt = now;
  try { Sound.unlock(); } catch (err) {}
  try { Sound.tap(); } catch (err) {}
  const doStart = function () {
    try {
      startRun(S.day);
    } catch (err) {
      bootErrors.push('start:' + (err && err.message));
      try {
        S.mode = 'playing'; S.modal = null;
        const ts = $('title-screen'); if (ts) ts.classList.add('hidden');
        const sm = $('settle-modal'); if (sm) sm.classList.add('hidden');
        const hm = $('hud'); if (hm) hm.classList.remove('hidden');
        const cm = $('controls'); if (cm) cm.classList.remove('hidden');
      } catch (e2) {}
      showErr('시작 중 문제: ' + (err && err.message ? err.message : err));
    }
  };
  // v6.0.8: 🔓 로그인 게이트 제거 — 로그인했거나 게스트 경고를 이미 본 세션이면 모달 없이 바로 출근!
  if (isLoggedInNow() || guestWarnSeen()) { doStart(); return; }
  showGuestStartWarning(doStart);   // 비로그인 게스트가 이 세션에서 처음 출근할 때만 1회 경고 모달
}
bindTapButton($('btn-start'), function (e) { safeStart(e); });
// v6.0.8: ⚠️ 게스트 출근 경고 모달 — [로그인하고 저장하기] / [⚠️ 경고 알고 그대로 시작]
bindTapButton($('gs-login'), function () {
  try { Sound.ui(); } catch (e) {}
  const cb = guestStartCb; guestStartCb = null;
  closeGuestStartModal();
  if (typeof PCBANG !== 'undefined' && PCBANG && typeof PCBANG.openAuthForStart === 'function') {
    PCBANG.openAuthForStart(function () { markGuestWarnSeen(false); if (cb) { try { cb(); } catch (e) {} } });
  } else if (cb) { try { cb(); } catch (e) {} }
});
bindTapButton($('gs-continue'), function () {
  try { Sound.ui(); } catch (e) {}
  const cb = guestStartCb; guestStartCb = null;
  let persist = false;
  try { persist = !!($('gs-noshow') && $('gs-noshow').checked); } catch (e) {}
  markGuestWarnSeen(persist);
  closeGuestStartModal();
  if (cb) { try { cb(); } catch (e) {} }
});
// v5.6: 홈 모드 선택 칩 4종 (v6.0.1: 🧒 잼민이 모드 추가)
GAME_MODE_IDS.forEach(function (mk) {
  bindTapButton($('mode-' + mk), function () { ModeUI.select(mk); });
});
bindTapButton($('btn-reset-day'), function () { try { Sound.ui(); S.modal = 'reset'; const rm = $('reset-confirm'); if (rm) rm.classList.remove('hidden'); } catch (e) {} });
bindTapButton($('rc-cancel'), function () { try { Sound.ui(); const rm = $('reset-confirm'); if (rm) rm.classList.add('hidden'); if (S.modal === 'reset') S.modal = null; } catch (e) {} });
bindTapButton($('rc-ok'), function () {
  try {
    Sound.ui();
    store.set(K.DAY, 1);
    Unlock.reset(); applyAllSeatLocks();
    if (S.mode === 'title') enterDemoScene();
    const rm = $('reset-confirm'); if (rm) rm.classList.add('hidden'); if (S.modal === 'reset') S.modal = null;
    refreshTitleStats();
    toast('🔄 1일차부터 다시 출근! 좌석 확장 해금도 초기화됐어요', '', 1600);
  } catch (e) {}
});
bindTapButton($('shop-tab-staff'), function () { try { Sound.unlock(); Sound.ui(); shopTabSet('staff'); } catch (e) {} });
bindTapButton($('shop-tab-extend'), function () { try { Sound.unlock(); Sound.ui(); shopTabSet('extend'); } catch (e) {} });
bindTapButton($('shop-tab-items'), function () { try { Sound.unlock(); Sound.ui(); shopTabSet('items'); } catch (e) {} });
// v6.0: 플레이 중 아이템 사용 버튼 (⚡ 부스터 · 🧪 멘탈 청심환 · 🧴 빌런 퇴치제)
bindTapButton($('use-booster'), function () { try { useBooster(); } catch (e) {} });
bindTapButton($('use-chungshim'), function () { try { useChungshim(); } catch (e) {} });
bindTapButton($('use-spray'), function () { try { useSpray(); } catch (e) {} });
bindTapButton($('vil-close'), function () { try { Sound.unlock(); Sound.ui(); } catch (e) {} try { closeVillainModal(true); } catch (e) {} });
bindTapButton($('btn-mute'), function () { try { toggleMute(); } catch (e) {} });
// ---- v5.3: 홈 메뉴 버튼 (고용 상점 · 게임 방법 · 소리 · 플레이 중 홈 복귀) ----
bindTapButton($('btn-home-shop'), function () { try { Sound.unlock(); if (S.mode !== 'title' || S.modal) return; openShop(); } catch (e) {} });
bindTapButton($('btn-home-guide'), function () { try { Sound.unlock(); if (S.mode !== 'title' || S.modal) return; openGuide(); } catch (e) {} });
bindTapButton($('btn-home-mute'), function () { try { toggleMute(); } catch (e) {} });
bindTapButton($('guide-close'), function () { try { closeGuide(); } catch (e) {} });
bindTapButton($('guide-ok'), function () { try { closeGuide(); } catch (e) {} });
bindTapButton($('btn-home'), function () { try { Sound.unlock(); openHomeConfirm(); } catch (e) {} });
bindTapButton($('hc-cancel'), function () { try { closeHomeConfirm(); } catch (e) {} });
bindTapButton($('hc-ok'), function () { try { const m = $('home-confirm'); if (m) m.classList.add('hidden'); Sound.ui(); goTitle(); } catch (e) {} });
bindTapButton($('btn-id-pass'), function () { try { Sound.ui(); decideID(true, false); } catch (e) {} });
bindTapButton($('btn-id-cut'), function () { try { Sound.ui(); decideID(false, false); } catch (e) {} });
bindTapButton($('btn-nextday'), function () {
  try {
    Sound.unlock();
    Sound.tap();
    // v6.0.8: 🔓 로그인은 선택 — 게스트도 다음 날 바로 출근! (차단·게이트 없음)
    // ♾️ 무한 모드: 하루 완료 → 멘탈을 이어 가며 다음 날 계속! (그 외 모드는 멘탈 새로 시작)
    if (S.cfg && S.cfg.isEndless && S.endReason === 'done') S._endlessCarry = { mental: S.mental };
    const next = S.day + 1;
    store.set(K.DAY, next);
    $('settle-modal').classList.add('hidden');
    startRun(next);
  } catch (e) {}
});
bindTapButton($('btn-retry'), function () {
  try {
    Sound.unlock(); Sound.tap();
    if (S.cfg && S.cfg.isEndless) return;   // 무한 모드는 재도전 대신 타이틀에서 새로 시작
    $('settle-modal').classList.add('hidden'); startRun(S.day);   // v6.0.8: 게스트도 바로 재도전!
  } catch (e) {}
});
bindTapButton($('btn-to-title'), function () {
  try { Sound.unlock(); Sound.ui(); $('settle-modal').classList.add('hidden'); goTitle(); } catch (e) {}
});
bindTapButton($('btn-view'), function () {
  try { Sound.unlock(); if (S.mode !== 'playing') return; setViewMode(cam.mode === 'overview' ? 'follow' : 'overview'); } catch (e) {}
});
bindTapButton($('btn-early'), function () {
  try { Sound.unlock(); if (S.mode !== 'playing' || S.modal) return; Sound.ui(); endShift('early'); } catch (e) {}
});
// ---- v5: 고용 상점 · 카운터 POS 드로어 ----
bindTapButton($('btn-shop'), function () {
  try { Sound.unlock(); if (S.mode !== 'playing' || S.modal) return; openShop(); } catch (e) {}
});
// v5.2: 조이스틱 토글 버튼 제거 (항상 켜짐)
bindTapButton($('pos-bar-btn'), function () {
  try { Sound.unlock(); if (S.mode !== 'playing') return; if (posDrawerIsOpen()) closePosDrawer(); else openPosDrawer(); } catch (e) {}
});
bindTapButton($('posd-close'), function () { try { Sound.ui(); closePosDrawer(); } catch (e) {} });
bindTapButton($('posd-backdrop'), function () { try { closePosDrawer(); } catch (e) {} });
bindTapButton($('shop-close'), function () { try { if (S.modal === 'shop') closeShop(); } catch (e) {} });
bindTapButton($('rep-close'), function () { try { Sound.unlock(); Sound.ui(); } catch (e) {} try { repClose(true); } catch (e) {} });
try {
  const _posList = $('posd-list');
  if (_posList) _posList.addEventListener('click', function (e) {
    const btn = e.target && e.target.closest ? e.target.closest('button[data-act]') : null;
    if (!btn) return;
    e.preventDefault(); e.stopPropagation();
    const act = btn.getAttribute('data-act');
    if (act === 'cook') posCook(Number(btn.getAttribute('data-oid')));
    else if (act === 'resolve') posResolve(Number(btn.getAttribute('data-cid')));
  });
  const _shopList = $('shop-list');
  if (_shopList) _shopList.addEventListener('click', function (e) {
    const eb = e.target && e.target.closest ? e.target.closest('button[data-extend]') : null;
    if (eb) {
      e.preventDefault(); e.stopPropagation();
      if (eb.disabled) return;
      buySeatGroup(eb.getAttribute('data-extend'));
      return;
    }
    const ib = e.target && e.target.closest ? e.target.closest('button[data-itembuy]') : null;
    if (ib) {
      e.preventDefault(); e.stopPropagation();
      if (ib.disabled) return;
      buyShopItem(ib.getAttribute('data-itembuy'));
      return;
    }
    const btn = e.target && e.target.closest ? e.target.closest('button[data-buy]') : null;
    if (!btn) return;
    e.preventDefault(); e.stopPropagation();
    if (btn.disabled) return;
    buyStaff(btn.getAttribute('data-buy'));
  });
} catch (e) {}

/* =========================================================
   v3: Canvas2D 쿼터뷰 폴백 렌더러 (#gl2d)
   - WebGL/Three가 어떤 이유로 실패(NO_THREE·NO_WEBGL·CTX_LOST·RENDER_ERR)해도
     절대 빈 어두운 화면이 나오지 않도록 PC방 매장 전체를 2D로 그립니다.
   - 카메라 투영은 proj3() (THREE 카메라와 동일한 원근) → DOM 말풍선과 정확히 정렬.
   - 정적 레이어(바닥·벽·간판·카운터·주방·좌석)는 캐시 캔버스, 캐릭터·파티클만 매 프레임.
   ========================================================= */
function cssHex(n) { return '#' + ('000000' + ((n >>> 0) & 0xffffff).toString(16)).slice(-6); }
function mixHex(hex, f) {
  let r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255;
  if (f <= 1) { r = Math.round(r * f); g = Math.round(g * f); b = Math.round(b * f); }
  else { const t = Math.min(1, f - 1); r = Math.round(r + (255 - r) * t); g = Math.round(g + (255 - g) * t); b = Math.round(b + (255 - b) * t); }
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
function colorCss(c) {
  try {
    if (c === null || c === undefined) return '#ffffff';
    if (typeof c === 'string') return c;
    if (typeof c === 'number') return cssHex(c);
    if (typeof c.getStyle === 'function') return c.getStyle();
    if (typeof c.getHex === 'function') return cssHex(c.getHex());
  } catch (e) {}
  return '#ffffff';
}
function pp(x, y, z) { return proj3(x, y, z); }
function polyPath2D(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
}
function fillPoly2D(ctx, pts, fill) { polyPath2D(ctx, pts); ctx.fillStyle = fill; ctx.fill(); }
function strokePoly2D(ctx, pts, stroke, lw) { polyPath2D(ctx, pts); ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
function rrPathOnly(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, Math.min(Math.abs(w), Math.abs(h)) / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
function rrFill2D(ctx, x, y, w, h, r, fill) { rrPathOnly(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
function drawBox2D(ctx, x0, x1, y0, y1, z0, z1, top, front, side) {
  if (_view.ex > x1) fillPoly2D(ctx, [pp(x1, y0, z1), pp(x1, y0, z0), pp(x1, y1, z0), pp(x1, y1, z1)], side);
  else if (_view.ex < x0) fillPoly2D(ctx, [pp(x0, y0, z0), pp(x0, y0, z1), pp(x0, y1, z1), pp(x0, y1, z0)], side);
  fillPoly2D(ctx, [pp(x0, y0, z1), pp(x1, y0, z1), pp(x1, y1, z1), pp(x0, y1, z1)], front);
  fillPoly2D(ctx, [pp(x0, y1, z0), pp(x1, y1, z0), pp(x1, y1, z1), pp(x0, y1, z1)], top);
}
function glowLine2D(ctx, ax, ay, az, bx, by, bz, color, lw, blur) {
  const a = pp(ax, ay, az), b = pp(bx, by, bz);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = color; ctx.shadowColor = color; ctx.shadowBlur = blur || 6; ctx.lineWidth = lw || 2;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  ctx.restore();
}
function drawTexQuad2D(ctx, img, x0, x1, yTop, yBot, z, alpha) {
  if (!img || !img.width) return;
  const tl = pp(x0, yTop, z), tr = pp(x1, yTop, z), bl = pp(x0, yBot, z);
  const iw = img.width, ih = img.height;
  ctx.save();
  if (alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.transform((tr.x - tl.x) / iw, (tr.y - tl.y) / iw, (bl.x - tl.x) / ih, (bl.y - tl.y) / ih, tl.x, tl.y);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}
/* v5.2: Y축으로 ry만큼 돌아간 세로 스크린 평면에 텍스처 매핑 (조리실 안쪽을 향하는 모니터 화면).
   평면 로컬 +x(오른쪽) = (cos ry, 0, -sin ry) → 텍스트 왼쪽 → 오른쪽이 그대로 매핑되므로 미반전.
   앞면(법선 = (sin ry, 0, cos ry)) 쪽에서 볼 때만 그린다. */
function drawTexQuadRotY2D(ctx, img, cx, cy, cz, w, h, ry, alpha) {
  if (!img || !img.width) return;
  const nx = Math.sin(ry), nz = Math.cos(ry);
  if ((_view.ex - cx) * nx + (_view.ez - cz) * nz <= 0.001) return;   // 뒷면이면 안 그림
  const rx = Math.cos(ry), rz = -Math.sin(ry), hw = w / 2, hh = h / 2;
  const tl = pp(cx - rx * hw, cy + hh, cz - rz * hw);
  const tr = pp(cx + rx * hw, cy + hh, cz + rz * hw);
  const bl = pp(cx - rx * hw, cy - hh, cz - rz * hw);
  const br = pp(cx + rx * hw, cy - hh, cz + rz * hw);
  const iw = img.width, ih = img.height;
  ctx.save();
  if (alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.beginPath(); ctx.moveTo(tl.x, tl.y); ctx.lineTo(tr.x, tr.y); ctx.lineTo(br.x, br.y); ctx.lineTo(bl.x, bl.y); ctx.closePath(); ctx.clip();
  ctx.transform((tr.x - tl.x) / iw, (tr.y - tl.y) / iw, (bl.x - tl.x) / ih, (bl.y - tl.y) / ih, tl.x, tl.y);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}
function drawFloorTex2D(ctx, img, x0, x1, z0, z1, y, alpha) {
  // v5.1: 바닥에 눕힌 텍스처 (조리실 '입장 가능 구역' 표지)
  if (!img || !img.width) return;
  const bl = pp(x0, y, z1), br = pp(x1, y, z1), tr = pp(x1, y, z0), tl = pp(x0, y, z0);
  const iw = img.width, ih = img.height;
  ctx.save();
  if (alpha !== undefined && alpha < 1) ctx.globalAlpha = alpha;
  ctx.beginPath(); ctx.moveTo(bl.x, bl.y); ctx.lineTo(br.x, br.y); ctx.lineTo(tr.x, tr.y); ctx.lineTo(tl.x, tl.y); ctx.closePath(); ctx.clip();
  ctx.transform((tr.x - tl.x) / iw, (tr.y - tl.y) / iw, (bl.x - tl.x) / ih, (bl.y - tl.y) / ih, tl.x, tl.y);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}
function glowText2D(ctx, text, px, py, size, color, glow) {
  ctx.save();
  ctx.font = '900 ' + Math.max(6, Math.round(size)) + 'px "Black Han Sans", "Jua", "Noto Sans CJK KR", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = Math.max(4, size * 0.5); }
  ctx.fillStyle = color; ctx.fillText(text, px, py);
  ctx.restore();
}

// v5.3: 좌석 드로잉을 부품(책상·의자·동적요소)으로 분리 — 2D 깊이 정렬(가림 처리)에 재사용
function drawSeatDesk2D(ctx, seat) {
  const x = seat.x, z = seat.z, dz = z + L.deskOff;
  const side = seat.side;
  const acc = side < 0 ? '#ff3ea5' : '#35e7ff';
  drawBox2D(ctx, x - 0.9, x + 0.9, 0.02, 0.68, dz - 0.4, dz + 0.4, '#1d1838', '#141030', '#0e0b22');
  drawBox2D(ctx, x - 0.93, x + 0.93, 0.68, 0.74, dz - 0.45, dz + 0.45, '#342d6c', '#241f4e', '#1b1740');
  glowLine2D(ctx, x - 0.9, 0.665, dz + 0.42, x + 0.9, 0.665, dz + 0.42, acc, 2, 5);
  drawTexQuad2D(ctx, seat.numTex, x - 0.19, x + 0.19, 0.61, 0.23, dz + 0.408, 0.98);
  drawBox2D(ctx, x - 0.27, x + 0.27, 0.74, 0.78, dz + 0.1, dz + 0.3, '#26263c', '#191926', '#12121c');
  drawBox2D(ctx, x + 0.34, x + 0.62, 0.74, 0.79, dz + 0.07, dz + 0.33, '#2b2c46', '#22233a', '#1a1b2c');
  drawBox2D(ctx, x - 0.05, x + 0.05, 0.74, 1.02, dz - 0.31, dz - 0.25, '#12131f', '#0b0c16', '#080910');
  const mc = pp(x, 1.15, dz - 0.28);
  const mw = 0.96 * mc.k, mh = 0.46 * mc.k;
  ctx.save();
  ctx.fillStyle = '#090a14'; rrPathOnly(ctx, mc.x - mw / 2, mc.y - mh / 2, mw, mh, mw * 0.06); ctx.fill();
  ctx.strokeStyle = 'rgba(96,120,205,0.65)'; ctx.lineWidth = 1; ctx.stroke();
  const sw = (mw - 8) / 2, shh = mh - 8;
  if (seat.texA) ctx.drawImage(seat.texA, mc.x - mw / 2 + 3, mc.y - mh / 2 + 4, sw, shh);
  if (seat.texB) ctx.drawImage(seat.texB, mc.x + 1.5, mc.y - mh / 2 + 4, sw, shh);
  ctx.restore();
  drawBox2D(ctx, x + 0.53, x + 0.79, 0.75, 1.25, dz - 0.31, dz + 0.11, '#1a1a28', '#101018', '#0c0c14');
  const hue = ((seat.id * 0.07) % 1 + 1) % 1;
  glowLine2D(ctx, x + 0.525, 0.84, dz - 0.05, x + 0.525, 1.2, dz - 0.05, 'hsl(' + Math.round(hue * 360) + ',100%,60%)', 2, 5);
  if (seat.locked) drawSeatLocked2D(ctx, seat);
}
/* v5.5: 잠긴 좌석(확장 전) — 어두운 커버(모니터 OFF) + 바닥 '준비 중 · 확장 가능' 라벨/테이프 */
function drawSeatLocked2D(ctx, seat) {
  const x = seat.x, z = seat.z, dz = z + L.deskOff;
  ctx.save();
  // 책상(모니터 포함) 앞면·윗면 커버
  fillPoly2D(ctx, [pp(x - 0.99, 0.05, dz + 0.52), pp(x + 0.99, 0.05, dz + 0.52), pp(x + 0.99, 1.4, dz + 0.52), pp(x - 0.99, 1.4, dz + 0.52)], 'rgba(3,5,14,0.76)');
  fillPoly2D(ctx, [pp(x - 0.99, 1.4, dz - 0.52), pp(x + 0.99, 1.4, dz - 0.52), pp(x + 0.99, 1.4, dz + 0.52), pp(x - 0.99, 1.4, dz + 0.52)], 'rgba(8,10,24,0.80)');
  fillPoly2D(ctx, [pp(x + 0.99, 0.05, dz - 0.52), pp(x + 0.99, 0.05, dz + 0.52), pp(x + 0.99, 1.4, dz + 0.52), pp(x + 0.99, 1.4, dz - 0.52)], 'rgba(3,5,14,0.70)');
  // 의자 커버
  fillPoly2D(ctx, [pp(x - 0.33, 0.02, z + 0.33), pp(x + 0.33, 0.02, z + 0.33), pp(x + 0.33, 1.5, z + 0.33), pp(x - 0.33, 1.5, z + 0.33)], 'rgba(3,5,14,0.72)');
  ctx.restore();
  // 바닥 라벨 + 노란 테이프
  const lz = z + L.serveOff;
  const a = pp(x - 0.93, 0.045, lz + 0.23), b = pp(x + 0.93, 0.045, lz + 0.23), c = pp(x + 0.93, 0.045, lz - 0.23), e = pp(x - 0.93, 0.045, lz - 0.23);
  fillPoly2D(ctx, [a, b, c, e], 'rgba(6,8,20,0.92)');
  strokePoly2D(ctx, [a, b, c, e], '#ffd23f', 1.6);
  glowLine2D(ctx, x - 0.86, 0.06, lz + 0.18, x + 0.86, 0.06, lz + 0.18, '#ffd23f', 2.2, 3);
  glowLine2D(ctx, x - 0.86, 0.06, lz - 0.18, x + 0.86, 0.06, lz - 0.18, '#ffd23f', 2.2, 3);
  const cp = pp(x, 0.06, lz);
  if (cp.d > 0.4) {
    ctx.save();
    ctx.font = '900 ' + Math.max(7, Math.round(0.125 * cp.k)) + 'px "Black Han Sans","Jua","Noto Sans CJK KR",sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe9a0';
    ctx.fillText('준비 중 · 확장 가능', cp.x, cp.y);
    ctx.restore();
  }
}
function drawSeatChair2D(ctx, seat) {
  const x = seat.x, z = seat.z;
  const side = seat.side;
  const acc = side < 0 ? '#ff3ea5' : '#35e7ff';
  const cb = pp(x, 0.05, z);
  ctx.save(); ctx.fillStyle = '#111119'; ctx.beginPath(); ctx.ellipse(cb.x, cb.y, 0.3 * cb.k, 0.14 * cb.k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  drawBox2D(ctx, x - 0.27, x + 0.27, 0.40, 0.52, z - 0.27, z + 0.27, '#2e265e', '#1e1938', '#161230');
  drawBox2D(ctx, x - 0.27, x + 0.27, 0.52, 1.32, z + 0.19, z + 0.31, '#272050', '#191532', '#120f28');
  drawBox2D(ctx, x - 0.2, x + 0.2, 1.30, 1.48, z + 0.2, z + 0.3, '#2e265e', '#191532', '#120f28');
  glowLine2D(ctx, x - 0.27, 0.62, z + 0.32, x - 0.27, 1.22, z + 0.32, acc, 1.6, 5);
  glowLine2D(ctx, x + 0.27, 0.62, z + 0.32, x + 0.27, 1.22, z + 0.32, acc, 1.6, 5);
}
function drawSeatDyn2D(ctx, seat, t) {
  const x = seat.x, z = seat.z, dz = z + L.deskOff;
  if (seat.locked) return;
  // RGB 스트립 색 사이클 (의자 등받이)
  const hue = ((t * 0.07 + seat.id * 0.19) % 1 + 1) % 1;
  const rgb = 'hsl(' + Math.round(hue * 360) + ',100%,60%)';
  glowLine2D(ctx, x - 0.27, 0.62, z + 0.33, x - 0.27, 1.22, z + 0.33, rgb, 2.2, 6);
  glowLine2D(ctx, x + 0.27, 0.62, z + 0.33, x + 0.27, 1.22, z + 0.33, rgb, 2.2, 6);
  // 모니터 글로우 (진상 붉은 경고 / 신분증 검사 핑크 / 완료 황금빛)
  if (seat.monGlowMat && seat.monGlowMat.opacity > 0.02) {
    const mc = pp(x, 1.13, dz - 0.26);
    const col = colorCss(seat.monGlowMat.color);
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, seat.monGlowMat.opacity + 0.15));
    const g2 = ctx.createRadialGradient(mc.x, mc.y, 1, mc.x, mc.y, 0.8 * mc.k);
    g2.addColorStop(0, col); g2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(mc.x, mc.y, 0.8 * mc.k, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // 청소 안 된 더러운 컵/그릇
  if (seat.dirtyGrp && seat.dirtyGrp.visible) {
    const dc = pp(x, 0.8, dz + 0.1);
    const s = 0.55 * dc.k;
    ctx.save();
    ctx.fillStyle = '#f2f2f2'; ctx.beginPath(); ctx.ellipse(dc.x + s * 0.9, dc.y + s * 0.08, s * 0.3, s * 0.22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.ellipse(dc.x - s * 0.8, dc.y + s * 0.12, s * 0.42, s * 0.28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a5a30'; ctx.beginPath(); ctx.ellipse(dc.x - s * 0.8, dc.y + s * 0.07, s * 0.3, s * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // v5.5: 빌런 소품 (외부 음식·키보드 난장판·유해 사이트 모자이크)
  const cv = seat.customer;
  if (cv && cv.villain) drawVillainProps2D(ctx, seat, cv.villain);
}
/* v5.5: 2D 폴백용 빌런 소품 */
function drawVillainProps2D(ctx, seat, v) {
  const x = seat.x, dz = seat.z + L.deskOff;
  if (v.kind === 'outside_food') {
    const icons = [['🍱', x - 0.48], ['🍲', x + 0.03], ['🍙', x + 0.5]];
    for (let i = 0; i < icons.length; i++) {
      const p = pp(icons[i][1], 0.84, dz + 0.16);
      if (p.d < 0.4) continue;
      ctx.save(); ctx.font = Math.max(8, Math.round(0.26 * p.k)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(icons[i][0], p.x, p.y); ctx.restore();
    }
  } else if (v.kind === 'dirty_kb') {
    const sp = pp(x - 0.06, 0.76, dz + 0.15);
    if (sp.d < 0.4) return;
    ctx.save();
    ctx.fillStyle = 'rgba(181,101,29,0.85)'; ctx.beginPath(); ctx.ellipse(sp.x, sp.y, 0.28 * sp.k, 0.12 * sp.k, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b34a';
    for (let i = 0; i < 8; i++) { const q = pp(x - 0.55 + ((i * 41) % 100) / 100 * 1.05, 0.77, dz + 0.08 + ((i * 29) % 100) / 100 * 0.28); ctx.fillRect(q.x - 1.5, q.y - 1.5, 3, 3); }
    ctx.fillStyle = '#ff3ea5';
    [x - 0.19, x + 0.16].forEach(function (kx) { const q = pp(kx, 0.77, dz + 0.2); ctx.fillRect(q.x - 0.05 * q.k, q.y - 0.02 * q.k, 0.1 * q.k, 0.05 * q.k); });
    ctx.restore();
  } else if (v.kind === 'kid_spill') {
    const sp = pp(x - 0.05, 0.76, dz + 0.15);
    if (sp.d >= 0.4) {
      ctx.save();
      ctx.fillStyle = 'rgba(90,42,16,0.9)'; ctx.beginPath(); ctx.ellipse(sp.x, sp.y, 0.32 * sp.k, 0.13 * sp.k, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(122,58,24,0.85)'; ctx.beginPath(); ctx.ellipse(sp.x + 0.3 * sp.k, sp.y + 0.02 * sp.k, 0.13 * sp.k, 0.06 * sp.k, 0, 0, Math.PI * 2); ctx.fill();
      const cp = pp(x + 0.46, 0.82, dz + 0.12);
      ctx.font = Math.max(8, Math.round(0.24 * cp.k)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🥤', cp.x, cp.y);
      ctx.restore();
    }
  } else if (v.kind === 'aju_smelly') {
    const p1 = pp(x - 0.42, 0.86, dz + 0.12), p2 = pp(x + 0.32, 0.86, dz + 0.16);
    if (p1.d >= 0.4) {
      ctx.save(); ctx.font = Math.max(8, Math.round(0.28 * p1.k)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(v.dish === '홍어' ? '🐟' : (v.dish === '김치' ? '🥬' : '🥘'), p1.x, p1.y);
      ctx.fillText('🍚', p2.x, p2.y); ctx.restore();
    }
  } else if (v.kind === 'adult_tab') {
    // 2D 폴백: 모니터 위 모자이크 + 경고 바 (추상 픽셀 블록만 — PG 안전)
    const mc = pp(x, 1.15, dz - 0.24), mw = 0.94 * mc.k, mh = 0.54 * mc.k;
    if (mc.d < 0.4) return;
    ctx.save();
    const cols2 = ['#8d919e', '#b7bac6', '#5c6070', '#ff8fd0', '#ffc1e6', '#d9539f', '#6f7380', '#e6e8f0'];
    const gx = mc.x - mw / 2, gy = mc.y - mh / 2, bw = mw / 8, bh = (mh - 12) / 4;
    ctx.fillStyle = '#140c1c'; rrPathOnly(ctx, gx - 2, gy - 2, mw + 4, mh + 4, 4); ctx.fill();
    ctx.fillStyle = '#d8192e'; ctx.fillRect(gx, gy, mw, 11);
    ctx.fillStyle = '#fff'; ctx.font = '900 ' + Math.max(6, Math.round(mw * 0.085)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('유해 사이트 감지!', mc.x, gy + 5.5);
    for (let ry = 0; ry < 4; ry++) for (let cx2 = 0; cx2 < 8; cx2++) {
      ctx.fillStyle = cols2[(cx2 * 5 + ry * 3 + seat.id) % cols2.length];
      ctx.fillRect(gx + cx2 * bw + 1, gy + 12 + ry * bh + 1, bw - 2, bh - 2);
    }
    ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 1.5; ctx.strokeRect(gx + 1, gy + 12, mw - 2, mh - 13);
    ctx.restore();
  }
}
// v5.3: 2D 깊이 정렬 — COLLIDERS의 책상 발판 남쪽 면(z1)보다 뒤(북쪽)에 선 캐릭터는 책상에 가려지도록
// 그 책상만 캐릭터 위에 다시 그린다. (의자는 다시 그리지 않아 앉은 손님을 덮지 않는다)
function drawSeatOccluders2D(ctx, t) {
  const chars = [];
  if (alba && alba.group && alba.group.visible !== false && alba.group.parent) chars.push({ x: alba.x, z: alba.z });
  for (let i = 0; i < S.guests.length; i++) { const g = S.guests[i]; if (g.group && g.group.parent) chars.push({ x: g.group.position.x, z: g.group.position.z }); }
  for (let i = 0; i < W.seats.length; i++) { const c = W.seats[i].customer; if (c && c.group && c.group.parent) chars.push({ x: c.group.position.x, z: c.group.position.z }); }
  for (let i = 0; i < S.leavers.length; i++) { const c = S.leavers[i]; if (c.group && c.group.parent) chars.push({ x: c.group.position.x, z: c.group.position.z }); }
  for (let i = 0; i < (S.staff || []).length; i++) { const st = S.staff[i]; if (st.group && st.group.parent) chars.push({ x: st.group.position.x, z: st.group.position.z }); }
  if (!chars.length) return;
  const marks = [];
  for (let i = 0; i < COLLIDERS.length; i++) {
    const c = COLLIDERS[i];
    if (c.kind !== 'desk') continue;
    let hit = false;
    for (let k = 0; k < chars.length; k++) {
      const ch = chars[k];
      if (ch.z >= c.z1 - 0.02) continue;                 // 책상 앞(남쪽)에 선 캐릭터는 가리지 않는다
      if (ch.z < c.z0 - 1.2) continue;                   // 너무 먼 북쪽 책상은 제외
      if (ch.x < c.x0 - 1.25 || ch.x > c.x1 + 1.25) continue;   // 화면상 겹칠 수 있는 좌우 범위
      hit = true; break;
    }
    if (hit) marks.push(c);
  }
  if (!marks.length) return;
  marks.sort(function (a, b) { return a.z1 - b.z1; });   // 먼(북쪽) 책상부터 → 가까운 책상이 마지막에 덮는다
  for (let i = 0; i < marks.length; i++) {
    const seat = W.seats[marks[i].ref - 1];
    if (!seat) continue;
    drawSeatDesk2D(ctx, seat);
    drawSeatDyn2D(ctx, seat, t);
  }
}
function drawStaticBack2D(ctx) {
  const w = _view.w, h = _view.h;
  const HW = L.halfW;
  const tx = W.tex2d || {};
  // 0) 배경
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0b1234'); bg.addColorStop(0.55, '#070a1c'); bg.addColorStop(1, '#04050d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // 1) 바닥 — 메인 홀 + 로비 (L자: 오른쪽 컴퓨터 존 아래는 L자 벽에서 끝)
  const fz0 = L.zFar, fz1 = L.zNear, mz1 = L.lWallZ;
  const mzz0 = L.backZ - 0.12, mzz1 = mz1 + 0.06, lx1 = L.lWallX + 0.06;
  const fg = ctx.createLinearGradient(0, pp(0, 0, fz0).y, 0, pp(0, 0, fz1).y);
  fg.addColorStop(0, '#16204c'); fg.addColorStop(0.5, '#0e1637'); fg.addColorStop(1, '#080b1e');
  fillPoly2D(ctx, [pp(-HW, 0, mzz0), pp(HW, 0, mzz0), pp(HW, 0, mzz1), pp(-HW, 0, mzz1)], fg);
  fillPoly2D(ctx, [pp(-HW, 0, mz1), pp(lx1, 0, mz1), pp(lx1, 0, fz1), pp(-HW, 0, fz1)], '#0c1330');
  // 타일 그리드 (바닥 두 영역 클립)
  ctx.save();
  ctx.beginPath();
  let p1 = pp(-HW, 0, mzz0); ctx.moveTo(p1.x, p1.y);
  let p2 = pp(HW, 0, mzz0); ctx.lineTo(p2.x, p2.y);
  let p3 = pp(HW, 0, mzz1); ctx.lineTo(p3.x, p3.y);
  let p4 = pp(-HW, 0, mzz1); ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  p1 = pp(-HW, 0, mz1); ctx.moveTo(p1.x, p1.y);
  p2 = pp(lx1, 0, mz1); ctx.lineTo(p2.x, p2.y);
  p3 = pp(lx1, 0, fz1); ctx.lineTo(p3.x, p3.y);
  p4 = pp(-HW, 0, fz1); ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(78,124,222,0.20)'; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -5.4; x <= 6.21; x += 0.9) { const a = pp(x, 0, fz0), b = pp(x, 0, fz1); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
  for (let z = -9.9; z <= 10.9; z += 0.9) { const a = pp(-HW, 0, z), b = pp(HW, 0, z); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
  ctx.stroke();
  ctx.restore();
  // 행 뒤 통로 네온 가이드
  AISLES.forEach(function (a, r) {
    const zl = (a.z0 + a.z1) / 2;
    const x0 = a.full ? -5.62 : -0.38, x1 = 5.62;
    glowLine2D(ctx, x0, 0.02, zl, x1, 0.02, zl, r % 2 ? 'rgba(53,231,255,0.34)' : 'rgba(255,62,165,0.34)', 1.8, 5);
  });
  // v5.1: 세로 통로 3곳(A↔B · B↔C · C↔D) — 넓게 뚫린 통로 경계 가이드
  L.colAisles.forEach(function (ca, ci) {
    const col = ci === 1 ? 'rgba(255,62,165,0.42)' : 'rgba(61,255,162,0.42)';
    glowLine2D(ctx, ca.x0, 0.02, ca.z0, ca.x0, 0.02, ca.z1, 'rgba(53,231,255,0.34)', 1.8, 5);
    glowLine2D(ctx, ca.x1, 0.02, ca.z0, ca.x1, 0.02, ca.z1, 'rgba(53,231,255,0.34)', 1.8, 5);
    glowLine2D(ctx, ca.x0 + 0.12, 0.02, ca.z0 + 0.1, ca.x1 - 0.12, 0.02, ca.z0 + 0.1, col, 2.6, 6);
  });
  // 입구 매트
  fillPoly2D(ctx, [pp(L.door.x0 + 0.12, 0, L.doorZ - 0.86), pp(L.door.x1 - 0.12, 0, L.doorZ - 0.86), pp(L.door.x1 - 0.12, 0, L.doorZ - 0.24), pp(L.door.x0 + 0.12, 0, L.doorZ - 0.24)], '#33265a');
  fillPoly2D(ctx, [pp(L.door.x0 + 0.26, 0, L.doorZ - 0.78), pp(L.door.x1 - 0.26, 0, L.doorZ - 0.78), pp(L.door.x1 - 0.26, 0, L.doorZ - 0.32), pp(L.door.x0 + 0.26, 0, L.doorZ - 0.32)], '#4d37a0');

  // 2) 뒷벽 (도면 위쪽 벽)
  const wt = 3.3, wz = L.backZ;
  const wg = ctx.createLinearGradient(0, pp(0, wt, wz).y, 0, pp(0, 0, wz).y);
  wg.addColorStop(0, '#1a1344'); wg.addColorStop(1, '#0c0920');
  fillPoly2D(ctx, [pp(-HW - 0.12, 0, wz), pp(HW + 0.12, 0, wz), pp(HW + 0.12, wt, wz), pp(-HW - 0.12, wt, wz)], wg);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let y = 0.4; y < wt; y += 0.4) { const a = pp(-HW + 0.2, y, wz + 0.14), b = pp(HW - 0.2, y, wz + 0.14); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
  ctx.stroke(); ctx.restore();
  glowLine2D(ctx, -HW + 0.3, 0.16, wz + 0.14, HW - 0.3, 0.16, wz + 0.14, 'rgba(255,62,165,0.9)', 2.2, 8);
  glowLine2D(ctx, -HW + 0.35, 0.1, wz + 0.14, -HW + 0.35, 2.8, wz + 0.14, 'rgba(53,231,255,0.75)', 2, 7);
  glowLine2D(ctx, HW - 0.35, 0.1, wz + 0.14, HW - 0.35, 2.8, wz + 0.14, 'rgba(53,231,255,0.75)', 2, 7);
  drawTexQuad2D(ctx, tx.backSign, -2.3, 2.3, 2.98, 2.38, wz + 0.15, 0.97);
  drawTexQuad2D(ctx, tx.posterA, -4.025, -2.775, 1.785, 1.315, wz + 0.15, 0.95);
  drawTexQuad2D(ctx, tx.posterB, 2.775, 4.025, 1.785, 1.315, wz + 0.15, 0.95);

  // 3) 낮은 벽: 왼쪽 벽 · 오른쪽 벽 · L자 벽(가로+세로)
  drawBox2D(ctx, -HW - 0.16, -HW + 0.06, 0, 0.8, fz0, fz1, '#191540', '#110e28', '#0e0b22');
  glowLine2D(ctx, -HW + 0.08, 0.82, fz0, -HW + 0.08, 0.82, fz1, 'rgba(255,62,165,0.8)', 1.8, 5);
  drawBox2D(ctx, HW - 0.06, HW + 0.16, 0, 0.8, fz0, mz1, '#191540', '#110e28', '#0e0b22');
  glowLine2D(ctx, HW - 0.08, 0.82, fz0, HW - 0.08, 0.82, mz1, 'rgba(53,231,255,0.8)', 1.8, 5);
  // L자 벽 가로 (z = lWallZ, x = lWallX..HW)
  drawBox2D(ctx, L.lWallX, HW + 0.08, 0, 0.8, mz1 - 0.05, mz1 + 0.17, '#191540', '#110e28', '#0e0b22');
  glowLine2D(ctx, L.lWallX + 0.1, 0.82, mz1 - 0.05, HW - 0.1, 0.82, mz1 - 0.05, 'rgba(53,231,255,0.85)', 2, 6);
  // L자 벽 세로 (x = lWallX, z = lWallZ..doorZ) — v6.0: 🚬 흡연실 복도 문 개구부 남기고 2분할!
  const _smD0 = L.smoke.doorZ0, _smD1 = L.smoke.doorZ1;
  drawBox2D(ctx, L.lWallX - 0.11, L.lWallX + 0.11, 0, 0.8, mz1, _smD0, '#191540', '#110e28', '#0e0b22');
  glowLine2D(ctx, L.lWallX - 0.11, 0.82, mz1, L.lWallX - 0.11, 0.82, _smD0, 'rgba(53,231,255,0.8)', 2, 6);
  drawBox2D(ctx, L.lWallX - 0.11, L.lWallX + 0.11, 0, 0.8, _smD1, L.doorZ, '#191540', '#110e28', '#0e0b22');
  glowLine2D(ctx, L.lWallX - 0.11, 0.82, _smD1, L.lWallX - 0.11, 0.82, L.doorZ, 'rgba(53,231,255,0.8)', 2, 6);
  glowLine2D(ctx, L.lWallX - 0.11, 0.03, _smD0, L.lWallX - 0.11, 0.03, _smD1, 'rgba(255,179,71,0.85)', 2.4, 7);

  // 4) 컴퓨터 존 24석 (뒤 줄 → 앞 줄: 왼쪽 존 1~10 · 오른쪽 존 11~24)
  for (let id = 1; id <= SEAT_TOTAL; id++) {
    const seat = W.seats[id - 1];
    if (!seat) continue;
    drawSeatDesk2D(ctx, seat);
    drawSeatChair2D(ctx, seat);
  }

  // 5) 조리실 (v5.1: 왼쪽 조리대 4화구 · 가운데 입장 가능 구역(열린 바닥 통로) · 오른쪽 모니터 카운터 · 남쪽 출입구)
  const K0 = L.kitchen, ST = L.stove, MC = L.monCounter, KW = L.kitchenWall;
  // 5-1) 조리실 바닥 타일 (입장 가능 구역 = 열린 바닥!)
  fillPoly2D(ctx, [pp(K0.x0, 0.014, K0.z0), pp(K0.x1, 0.014, K0.z0), pp(K0.x1, 0.014, K0.z1), pp(K0.x0, 0.014, K0.z1)], '#12274a');
  ctx.save();
  ctx.strokeStyle = 'rgba(70,140,220,0.42)'; ctx.lineWidth = 1;
  for (let zg = K0.z0 + 0.42; zg < K0.z1; zg += 0.42) { const a = pp(K0.x0, 0.014, zg), b = pp(K0.x1, 0.014, zg); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  for (let xg = K0.x0 + 0.42; xg < K0.x1; xg += 0.42) { const a = pp(xg, 0.014, K0.z0), b = pp(xg, 0.014, K0.z1); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  ctx.restore();
  // 입장 가능 구역 바닥 경계 네온 + 남쪽 출입구 라인 + '입장 가능 구역' 바닥 표지
  glowLine2D(ctx, ST.x1 + 0.05, 0.03, K0.z0 + 0.1, ST.x1 + 0.05, 0.03, K0.z1 - 0.1, 'rgba(53,231,255,0.7)', 2, 6);
  glowLine2D(ctx, MC.x0 - 0.05, 0.03, MC.z0 + 0.05, MC.x0 - 0.05, 0.03, MC.z1 - 0.05, 'rgba(53,231,255,0.7)', 2, 6);
  glowLine2D(ctx, MC.x0, 0.03, L.entryOpen.z + 0.04, MC.x1, 0.03, L.entryOpen.z + 0.04, 'rgba(61,255,162,0.95)', 2.6, 7);
  drawFloorTex2D(ctx, tx.passage, -5.08, -3.92, 4.875, 5.165, 0.026, 0.98);
  // 5-2) 조리실 북쪽 낮은 벽
  drawBox2D(ctx, KW.x0, KW.x1, 0, 0.95, KW.z0, KW.z1, '#1c2748', '#131c36', '#0c1328');
  glowLine2D(ctx, KW.x0 + 0.05, 0.9, KW.z1 - 0.02, KW.x1 - 0.05, 0.9, KW.z1 - 0.02, 'rgba(53,231,255,0.75)', 2, 6);
  // 5-3) 왼쪽 세로 조리대 (가스레인지 4화구)
  drawBox2D(ctx, ST.x0, ST.x1, 0, 0.9, ST.z0, ST.z1, '#26385c', '#172542', '#0f1830');
  drawBox2D(ctx, ST.x0 - 0.03, ST.x1 + 0.03, 0.9, 0.96, ST.z0 - 0.03, ST.z1 + 0.03, '#4d628c', '#394a6c', '#2c3b58');
  glowLine2D(ctx, ST.x1 + 0.03, 0.8, ST.z0 + 0.15, ST.x1 + 0.03, 0.8, ST.z1 - 0.15, 'rgba(255,210,63,0.9)', 2.2, 7);
  // 화구 + 냄비 4개
  L.burners.forEach(function (b) {
    const c = pp(b.x, 0.995, b.z);
    const kk = c.k;
    ctx.save();
    ctx.fillStyle = '#0b0d16'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 0.28 * kk, 0.16 * kk, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7f8a9f'; ctx.beginPath(); ctx.ellipse(c.x, c.y - 0.02 * kk, 0.2 * kk, 0.12 * kk, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#aab6c8'; ctx.fillRect(c.x - 0.185 * kk, c.y - 0.17 * kk, 0.37 * kk, 0.16 * kk);
    ctx.fillStyle = '#e6edf7'; ctx.beginPath(); ctx.ellipse(c.x, c.y - 0.17 * kk, 0.205 * kk, 0.12 * kk, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d4759'; ctx.beginPath(); ctx.ellipse(c.x, c.y - 0.17 * kk, 0.16 * kk, 0.09 * kk, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
  // 컵라면/냄비 스택 (조리대 위 양 끝)
  [0xff4d5e, 0xffd23f, 0xff8a00].forEach(function (col, i) {
    const p = pp(ST.x0 + 0.12, 1.04, 1.32 + i * 0.17);
    ctx.save(); ctx.fillStyle = cssHex(col); ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.065 * p.k, 0.05 * p.k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  });
  for (let i = 0; i < 4; i++) {
    const p = pp(ST.x0 + 0.13, 1.0 + i * 0.085, 5.74);
    ctx.save(); ctx.fillStyle = i % 2 ? '#d9dde6' : '#f0f0f0'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.115 * p.k, 0.045 * p.k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // 5-4) 오른쪽 세로 모니터 카운터 (남쪽 z=4.40 아래는 출입구로 열림!)
  drawBox2D(ctx, MC.x0, MC.x1, 0, 0.9, MC.z0, MC.z1, '#26385c', '#172542', '#0f1830');
  drawBox2D(ctx, MC.x0 - 0.03, MC.x1 + 0.03, 0.9, 0.96, MC.z0 - 0.03, MC.z1 + 0.03, '#4d628c', '#394a6c', '#2c3b58');
  glowLine2D(ctx, MC.x0 - 0.03, 0.8, MC.z0 + 0.12, MC.x0 - 0.03, 0.8, MC.z1 - 0.12, 'rgba(255,210,63,0.9)', 2.2, 7);
  glowLine2D(ctx, MC.x0, 0.86, MC.z1 + 0.02, MC.x1, 0.86, MC.z1 + 0.02, 'rgba(53,231,255,0.85)', 2, 6);
  // 완성 접시 트레이 판 (카운터 위 · 통로 쪽 가장자리)
  const TB = L.trayBoard;
  fillPoly2D(ctx, [pp(TB.x - 0.19, 0.997, TB.z0), pp(TB.x + 0.19, 0.997, TB.z0), pp(TB.x + 0.19, 0.997, TB.z1), pp(TB.x - 0.19, 0.997, TB.z1)], '#4a3a26');
  // v5.2: 모니터 2대 — 화면(민원접수·주문 모니터)이 조리실 안쪽(서쪽)으로 돌아섰다!
  //       법선 = (−0.85, 0, +0.52) → 조리대 앞 알바생·카메라 쪽(남서)을 향해 정면으로 읽힌다. (글씨 미반전)
  const MON_RY2 = -1.02, monNx2 = Math.sin(MON_RY2), monNz2 = Math.cos(MON_RY2), monSx2 = -3.44, monSy2 = 1.50;
  [{ z: L.monComplaintZ, img: tx.monComplaint, c: '#ff5ab8' }, { z: L.monOrderZ, img: tx.monOrder, c: '#3dffa2' }].forEach(function (md) {
    const cz = md.z;
    const rx2 = Math.cos(MON_RY2), rz2 = -Math.sin(MON_RY2);
    const P = function (lx, ly, y) { return pp(monSx2 + rx2 * lx + monNx2 * ly, y, cz + rz2 * lx + monNz2 * ly); };
    // 받침 기둥 (화면 뒤쪽 아래 → 카운터 상판)
    fillPoly2D(ctx, [P(-0.07, -0.17, 0.99), P(0.07, -0.17, 0.99), P(0.07, -0.10, 1.32), P(-0.07, -0.10, 1.32)], '#101426');
    // 본체(뒤판)
    fillPoly2D(ctx, [P(-0.35, -0.03, 1.73), P(0.35, -0.03, 1.73), P(0.35, -0.03, 1.27), P(-0.35, -0.03, 1.27)], '#0c1020');
    // 화면 (앞면); 뒷면이면 drawTexQuadRotY2D가 알아서 스킵
    drawTexQuadRotY2D(ctx, md.img, monSx2 + monNx2 * 0.02, monSy2, cz + monNz2 * 0.02, 0.62, 0.42, MON_RY2, 1);
    if ((_view.ex - monSx2) * monNx2 + (_view.ez - cz) * monNz2 > 0.001) {
      strokePoly2D(ctx, [P(-0.32, 0.03, 1.72), P(0.32, 0.03, 1.72), P(0.32, 0.03, 1.28), P(-0.32, 0.03, 1.28)], md.c, 1.8);
    }
  });
  // 조리실 명판 (북쪽 낮은 벽 위)
  drawTexQuad2D(ctx, tx.plateKitchen, -5.0, -3.84, 1.75, 1.37, KW.z1 + 0.06, 0.97);

  // 6) 음료 판매대 (도면: 왼쪽 벽 · 2×2 = 4칸)
  const D = L.drinks;
  drawBox2D(ctx, D.x0, D.x1, 0, 1.05, D.z0, D.z1, '#26395e', '#16223e', '#0e172c');
  drawBox2D(ctx, D.x0 - 0.04, D.x1 + 0.04, 1.05, 1.12, D.z0 - 0.04, D.z1 + 0.04, '#4a6b9c', '#37527a', '#2a3f5e');
  glowLine2D(ctx, D.x1 + 0.02, 0.86, D.z0 + 0.1, D.x1 + 0.02, 0.86, D.z1 - 0.1, 'rgba(53,231,255,0.9)', 2, 6);
  const binDefs = [[D.x0 + 0.62, D.z0 + 0.55], [D.x0 + 0.62, D.z0 + 1.62], [D.x0 + 1.75, D.z0 + 0.55], [D.x0 + 1.75, D.z0 + 1.62]];
  const bottleCols = ['#ff3b5c', '#35e7ff', '#ffd23f', '#3dffa2'];
  binDefs.forEach(function (b, i) {
    drawBox2D(ctx, b[0] - 0.42, b[0] + 0.42, 1.1, 1.22, b[1] - 0.42, b[1] + 0.42, '#1f3a6a', '#0d1830', '#0a1224');
    for (let q = 0; q < 6; q++) {
      const bp = pp(b[0] - 0.24 + (q % 3) * 0.24, 1.44, b[1] - 0.19 + Math.floor(q / 3) * 0.38);
      ctx.save(); ctx.fillStyle = bottleCols[i]; ctx.beginPath(); ctx.ellipse(bp.x, bp.y, 0.06 * bp.k, 0.075 * bp.k, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(bp.x, bp.y - 0.085 * bp.k, 0.026 * bp.k, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
  });
  drawTexQuad2D(ctx, tx.signDrink, D.cx - 1.1, D.cx + 1.1, 1.93, 1.51, D.z1 + 0.02, 0.98);

  // 7) 시간계산 부스 (도면: 입구 바로 오른쪽, 하단 중앙)
  const Kk = L.kiosk;
  drawBox2D(ctx, Kk.x0, Kk.x1, 0, 1.0, Kk.z0, Kk.z1, '#26306a', '#141a3c', '#0d122c');
  drawBox2D(ctx, Kk.x0 - 0.04, Kk.x1 + 0.04, 1.0, 1.07, Kk.z0 - 0.04, Kk.z1 + 0.04, '#4a5aa0', '#36447e', '#28335e');
  drawTexQuad2D(ctx, tx.kiosk, Kk.cx - 0.76, Kk.cx + 0.76, 1.63, 1.01, Kk.z0 + 0.16, 1);
  drawTexQuad2D(ctx, tx.kioskSign, Kk.cx - 0.85, Kk.cx + 0.85, 2.09, 1.67, Kk.z0 + 0.0, 0.97);
  // 8) v6.0: 🚬 흡연실 유리 부스 + 복도
  drawSmokeRoom2D(ctx);
}

/* v6.0: 2D 폴백용 흡연실 유리 부스 정적 레이어 */
function drawSmokeRoom2D(ctx) {
  const SM = L.smoke;
  // 복도 + 부스 바닥
  fillPoly2D(ctx, [pp(L.lWallX, 0.011, SM.doorZ0), pp(SM.x0, 0.011, SM.doorZ0), pp(SM.x0, 0.011, SM.doorZ1), pp(L.lWallX, 0.011, SM.doorZ1)], '#141b38');
  fillPoly2D(ctx, [pp(SM.x0, 0.012, SM.z0), pp(SM.x1, 0.012, SM.z0), pp(SM.x1, 0.012, SM.z1), pp(SM.x0, 0.012, SM.z1)], '#1c2448');
  ctx.save();
  polyPath2D(ctx, [pp(SM.x0, 0.012, SM.z0), pp(SM.x1, 0.012, SM.z0), pp(SM.x1, 0.012, SM.z1), pp(SM.x0, 0.012, SM.z1)]); ctx.clip();
  ctx.strokeStyle = 'rgba(255,179,71,0.18)'; ctx.lineWidth = 1;
  for (let x = SM.x0; x <= SM.x1 + 0.01; x += 0.7) { const a = pp(x, 0.012, SM.z0), b = pp(x, 0.012, SM.z1); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  for (let z = SM.z0; z <= SM.z1 + 0.01; z += 0.7) { const a = pp(SM.x0, 0.012, z), b = pp(SM.x1, 0.012, z); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  ctx.restore();
  // 유리벽 (북 · 동 · 남 · 서쪽 문 양옆)
  const gFill = 'rgba(143,224,255,0.18)', gLine = 'rgba(159,232,255,0.72)';
  // 북쪽 유리벽 (카메라 정면)
  fillPoly2D(ctx, [pp(SM.x0, 0, SM.z0), pp(SM.x1, 0, SM.z0), pp(SM.x1, 1.85, SM.z0), pp(SM.x0, 1.85, SM.z0)], gFill);
  strokePoly2D(ctx, [pp(SM.x0, 0, SM.z0), pp(SM.x1, 0, SM.z0), pp(SM.x1, 1.85, SM.z0), pp(SM.x0, 1.85, SM.z0)], gLine, 1.6);
  // 동쪽 유리벽
  fillPoly2D(ctx, [pp(SM.x1, 0, SM.z0), pp(SM.x1, 0, SM.z1), pp(SM.x1, 1.85, SM.z1), pp(SM.x1, 1.85, SM.z0)], 'rgba(143,224,255,0.12)');
  strokePoly2D(ctx, [pp(SM.x1, 0, SM.z0), pp(SM.x1, 0, SM.z1), pp(SM.x1, 1.85, SM.z1), pp(SM.x1, 1.85, SM.z0)], gLine, 1.4);
  // 남쪽 유리벽
  fillPoly2D(ctx, [pp(SM.x0, 0, SM.z1), pp(SM.x1, 0, SM.z1), pp(SM.x1, 1.85, SM.z1), pp(SM.x0, 1.85, SM.z1)], 'rgba(143,224,255,0.12)');
  strokePoly2D(ctx, [pp(SM.x0, 0, SM.z1), pp(SM.x1, 0, SM.z1), pp(SM.x1, 1.85, SM.z1), pp(SM.x0, 1.85, SM.z1)], gLine, 1.4);
  // 서쪽 유리벽 문 양옆 조각
  fillPoly2D(ctx, [pp(SM.x0 - 0.06, 0, SM.doorZ0), pp(SM.x0, 0, SM.doorZ0), pp(SM.x0, 1.85, SM.doorZ0), pp(SM.x0 - 0.06, 1.85, SM.doorZ0)], gFill);
  fillPoly2D(ctx, [pp(SM.x0 - 0.06, 0, SM.doorZ1), pp(SM.x0, 0, SM.doorZ1), pp(SM.x0, 1.85, SM.doorZ1), pp(SM.x0 - 0.06, 1.85, SM.doorZ1)], gFill);
  // 기둥
  [[SM.x0, SM.z0], [SM.x1, SM.z0], [SM.x1, SM.z1], [SM.x0, SM.z1], [SM.x0, SM.doorZ0], [SM.x0, SM.doorZ1]].forEach(function (p) {
    const a = pp(p[0], 0, p[1]), b = pp(p[0], 2.0, p[1]);
    ctx.save(); ctx.strokeStyle = '#2a3558'; ctx.lineWidth = Math.max(1.5, 0.09 * a.k); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
  });
  // 재떨이 스탠드
  drawBox2D(ctx, 4.35, 4.75, 0, 0.62, 9.35, 9.75, '#3a4058', '#2a3048', '#20263a');
  // '흡연실' 네온 간판
  const tx = W.tex2d || {};
  if (tx.smokeSign) drawTexQuad2D(ctx, tx.smokeSign, SM.cx - 0.75, SM.cx + 0.75, 2.355, 1.885, SM.z0 + 0.1, 0.98);
}

function drawStaticFront2D(ctx) {
  const D = L.door, dz = L.doorZ;
  const tx = W.tex2d || {};
  // 하단 낮은 유리 칸막이 (입구 오른쪽 ~ L자 벽 세로)
  drawBox2D(ctx, D.x1, L.lWallX, 0, 0.52, dz + 0.02, dz + 0.16, '#1a1538', '#151130', '#100d26');
  glowLine2D(ctx, D.x1 + 0.05, 0.55, dz + 0.02, L.lWallX - 0.05, 0.55, dz + 0.02, 'rgba(255,62,165,0.9)', 2.2, 7);
  // 문틀
  drawBox2D(ctx, D.x0 - 0.06, D.x0 + 0.04, 0, 1.4, dz - 0.07, dz + 0.07, '#93a2d0', '#7f8fc0', '#62719e');
  drawBox2D(ctx, D.x1 - 0.04, D.x1 + 0.06, 0, 1.4, dz - 0.07, dz + 0.07, '#93a2d0', '#7f8fc0', '#62719e');
  drawBox2D(ctx, D.x0 - 0.08, D.x1 + 0.08, 1.37, 1.47, dz - 0.08, dz + 0.08, '#93a2d0', '#7f8fc0', '#62719e');
  // 유리 슬라이딩 도어 2짝
  const mid = D.cx;
  const glL = [pp(D.x0 + 0.03, 0.04, dz), pp(mid - 0.03, 0.04, dz), pp(mid - 0.03, 1.24, dz), pp(D.x0 + 0.03, 1.24, dz)];
  const glR = [pp(mid + 0.03, 0.04, dz), pp(D.x1 - 0.03, 0.04, dz), pp(D.x1 - 0.03, 1.24, dz), pp(mid + 0.03, 1.24, dz)];
  fillPoly2D(ctx, glL, 'rgba(127,216,255,0.20)'); strokePoly2D(ctx, glL, 'rgba(140,225,255,0.55)', 1.2);
  fillPoly2D(ctx, glR, 'rgba(127,216,255,0.20)'); strokePoly2D(ctx, glR, 'rgba(140,225,255,0.55)', 1.2);
  // 손잡이
  fillPoly2D(ctx, [pp(mid - 0.24, 0.46, dz + 0.05), pp(mid - 0.16, 0.46, dz + 0.05), pp(mid - 0.16, 0.82, dz + 0.05), pp(mid - 0.24, 0.82, dz + 0.05)], '#ffd23f');
  fillPoly2D(ctx, [pp(mid + 0.16, 0.46, dz + 0.05), pp(mid + 0.24, 0.46, dz + 0.05), pp(mid + 0.24, 0.82, dz + 0.05), pp(mid + 0.16, 0.82, dz + 0.05)], '#ffd23f');
  drawTexQuad2D(ctx, tx.doorLabel, D.cx - 0.39, D.cx + 0.33, 1.02, 0.3, dz + 0.035, 0.62);
  drawTexQuad2D(ctx, tx.open, D.cx - 0.525, D.cx + 0.525, 1.81, 1.5, dz - 0.04, 1);
}

function buildStatic2D() {
  const pw = R2D.cv.width, ph = R2D.cv.height, dpr = R2D.dpr;
  if (!R2D.staticCv) { R2D.staticCv = makeCanvas(pw, ph); R2D.sctx = R2D.staticCv.getContext('2d'); }
  if (R2D.staticCv.width !== pw || R2D.staticCv.height !== ph) { R2D.staticCv.width = pw; R2D.staticCv.height = ph; }
  if (!R2D.frontCv) { R2D.frontCv = makeCanvas(pw, ph); R2D.fctx = R2D.frontCv.getContext('2d'); }
  if (R2D.frontCv.width !== pw || R2D.frontCv.height !== ph) { R2D.frontCv.width = pw; R2D.frontCv.height = ph; }
  const ctx = R2D.sctx;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, pw, ph);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawStaticBack2D(ctx);
  const fx = R2D.fctx;
  fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, pw, ph);
  fx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawStaticFront2D(fx);
  R2D.staticKey = _view.key + '|' + Unlock.sig();
}

/* ---------------------------------------------------------
   v5: Canvas2D 폴백 — 진짜 3D 투영 다면체 R6 캐릭터
   - 캐릭터 로컬 좌표(x 오른쪽, y 위, z 앞)의 박스들을 yaw·관절 회전 → 카메라 투영(pp)으로 8꼭짓점 계산
   - 보이는 면(법선·시선)만 골라 방향광 음영(면별 밝기)으로 채우고, 먼 박스부터 Z 정렬해 그립니다
   - 베벨 앞판·모자 챙·안경테·헤드셋·앞치마·2단 신발·쟁반까지 3D와 같은 디테일
   --------------------------------------------------------- */
const _c2dColCache = {};
function c2dRgb(col) {
  const key = String(col);
  if (_c2dColCache[key]) return _c2dColCache[key];
  let r = 255, g = 255, b = 255;
  if (typeof col === 'number') { r = (col >> 16) & 255; g = (col >> 8) & 255; b = col & 255; }
  else if (typeof col === 'string') {
    const s = col.trim();
    if (s[0] === '#') { let hx = s.slice(1); if (hx.length === 3) hx = hx[0] + hx[0] + hx[1] + hx[1] + hx[2] + hx[2]; const n = parseInt(hx, 16); if (isFinite(n)) { r = (n >> 16) & 255; g = (n >> 8) & 255; b = n & 255; } }
    else if (s.indexOf('rgb') === 0) { const mm = s.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/); if (mm) { r = +mm[1]; g = +mm[2]; b = +mm[3]; } }
  }
  const out = [r, g, b];
  _c2dColCache[key] = out;
  return out;
}
function c2dShade(col, lum) { const c = c2dRgb(col); return 'rgb(' + Math.round(clamp(c[0] * lum, 0, 255)) + ',' + Math.round(clamp(c[1] * lum, 0, 255)) + ',' + Math.round(clamp(c[2] * lum, 0, 255)) + ')'; }
function c2dHex(col, f) { const c = c2dRgb(col); return 'rgb(' + Math.round(clamp(c[0] * f, 0, 255)) + ',' + Math.round(clamp(c[1] * f, 0, 255)) + ',' + Math.round(clamp(c[2] * f, 0, 255)) + ')'; }
const BOX_FACES2D = [
  { n: [1, 0, 0], c: [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]] },
  { n: [-1, 0, 0], c: [[-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, -1, -1]] },
  { n: [0, 1, 0], c: [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]] },
  { n: [0, -1, 0], c: [[-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1]] },
  { n: [0, 0, 1], c: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
  { n: [0, 0, -1], c: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] }
];
const LIGHT2D = (function () { const x = -0.36, y = 0.82, z = 0.44; const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; })();
function drawQuadTex2D(ctx, img, pts) { // pts: [BL, BR, TR, TL]
  if (!img || !img.width) return;
  const tl = pts[3], tr = pts[2], bl = pts[0];
  const iw = img.width, ih = img.height;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y); ctx.closePath(); ctx.clip();
  ctx.transform((tr.x - tl.x) / iw, (tr.y - tl.y) / iw, (bl.x - tl.x) / ih, (bl.y - tl.y) / ih, tl.x, tl.y);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}
// v5.1: 2D 폴백 캐릭터 둥글기 헬퍼 — 면을 살짝 안쪽으로 줄이고 모서리를 둥근 곡선으로 그려 종이박스 느낌 제거
function shrinkPoly2D(pts, d) {
  let cx = 0, cy = 0;
  for (let i = 0; i < pts.length; i++) { cx += pts[i].x; cy += pts[i].y; }
  cx /= pts.length; cy /= pts.length;
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const dx = cx - pts[i].x, dy = cy - pts[i].y, L = Math.hypot(dx, dy) || 1;
    const k = Math.min(0.4, d / L);
    out.push({ x: pts[i].x + dx * k, y: pts[i].y + dy * k });
  }
  return out;
}
function roundPolyPath2D(ctx, pts, rad) {
  const n = pts.length;
  ctx.beginPath();
  if (n < 3 || !(rad > 0.3)) {
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < n; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath(); return;
  }
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const v1x = p0.x - p1.x, v1y = p0.y - p1.y, l1 = Math.hypot(v1x, v1y) || 1;
    const v2x = p2.x - p1.x, v2y = p2.y - p1.y, l2 = Math.hypot(v2x, v2y) || 1;
    const r1 = Math.min(rad, l1 * 0.42), r2 = Math.min(rad, l2 * 0.42);
    const ax = p1.x + v1x / l1 * r1, ay = p1.y + v1y / l1 * r1;
    const bx = p1.x + v2x / l2 * r2, by = p1.y + v2y / l2 * r2;
    if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
    ctx.quadraticCurveTo(p1.x, p1.y, bx, by);
  }
  ctx.closePath();
}
function fillRoundPoly2D(ctx, pts, rad, fill) { roundPolyPath2D(ctx, pts, rad); ctx.fillStyle = fill; ctx.fill(); }
function drawQuadTexPath2D(ctx, img, pts, clipPts, rad) { // 텍스처는 원래 쿼드에 맞춰 매핑하되 둥근 안쪽 면으로 클립
  if (!img || !img.width) return;
  const tl = pts[3], tr = pts[2], bl = pts[0];
  const iw = img.width, ih = img.height;
  ctx.save();
  roundPolyPath2D(ctx, clipPts, rad); ctx.clip();
  ctx.transform((tr.x - tl.x) / iw, (tr.y - tl.y) / iw, (bl.x - tl.x) / ih, (bl.y - tl.y) / ih, tl.x, tl.y);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}
function drawChar2D(ctx, c, t) {
  const grp = c.group;
  const gp = grp.position;
  const base = pp(gp.x, 0, gp.z);
  if (base.d < 1) return;
  const kk = base.k;
  const refs = c.refs || {};
  const look = c.look || MAEUL;
  const skin = look.skin || MAEUL.skin;
  const shirt = look.shirtHex || MAEUL.shirtHex;
  const pants = look.pantsHex || MAEUL.pantsHex;
  const yaw = (grp.rotation && grp.rotation.y) || 0;
  const cs = Math.cos(yaw), sn = Math.sin(yaw);
  const wx0 = gp.x, wy0 = gp.y || 0, wz0 = gp.z;
  const rotX = function (r) { return (r && r.rotation) ? r.rotation.x : 0; };
  const rotZ = function (r) { return (r && r.rotation) ? r.rotation.z : 0; };
  const legL = rotX(refs.legL), legR = rotX(refs.legR), armL = rotX(refs.armL), armR = rotX(refs.armR);
  const armLz = rotZ(refs.armL), armRz = rotZ(refs.armR);
  const headRx = rotX(refs.headGrp);
  function toWorld(x, y, z) { return { x: wx0 + x * cs + z * sn, y: wy0 + y, z: wz0 - x * sn + z * cs }; }
  const boxes = [];
  function B(w, h, d, cx, cy, cz, color, o) {
    o = o || {};
    boxes.push({ w: w, h: h, d: d, cx: cx, cy: cy, cz: cz, color: color, px: o.px || 0, py: o.py || 0, pz: o.pz || 0, rx: o.rx || 0, rz: o.rz || 0, tex: o.tex || null, badge: o.badge || null, emis: o.emis || 0 });
  }
  // ---- 접촉 그림자 ----
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath(); ctx.ellipse(base.x, base.y, 0.46 * kk, 0.17 * kk, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // ---- R6 치수 (3D buildChar와 동일 · v5.3 정통 로블록스 R6 기본 바디) ----
  const legPivotY = 0.58, legX = 0.145;                // 다리 1×2×1 — 골반 바로 아래 딱 붙음
  const torsoBottom = 0.58, torsoTop = 1.16, torsoD = 0.29;   // 몸통 2×2×1
  const armPivotY = torsoTop, armX = 0.435;            // 팔 1×2×1 — 어깨 옆면에 정확히 맞닿음(틈 0)
  const HEAD = 0.38, headBase = torsoTop - 0.005, hcy = headBase + HEAD / 2;
  const HO = { px: 0, py: headBase, pz: 0, rx: headRx };

  // 다리 (직사각형 1개씩 · 신발/밑창 없음)
  [-1, 1].forEach(function (sx) {
    const lx = sx * legX, rx = sx < 0 ? legL : legR;
    B(0.29, 0.58, 0.29, lx, legPivotY - 0.29, 0, pants, { px: lx, py: legPivotY, pz: 0, rx: rx });
  });
  // 몸통 (직사각형 1개 · 칼라/벨트/장식 없음)
  B(0.58, 0.58, 0.29, 0, torsoBottom + 0.29, 0, shirt);
  // 팔 (직사각형 1개씩 · 커프스/손 블록 없음 — 어깨에서 묵직하게 흔들림)
  [-1, 1].forEach(function (sx) {
    const ax = sx * armX, rx = sx < 0 ? armL : armR, rz = sx < 0 ? armLz : armRz;
    B(0.29, 0.58, 0.29, ax, armPivotY - 0.29, 0, shirt, { px: ax, py: armPivotY, pz: 0, rx: rx, rz: rz });
  });
  // 머리 (소프트 큐브 + 손그림 얼굴 텍스처를 +z 면에 · 어깨선에 틈 없이 바로 얹힘)
  B(HEAD, HEAD, HEAD, 0, hcy, 0, skin, { px: 0, py: headBase, pz: 0, rx: headRx, tex: refs.face && refs.face.canvas });
  // 머리카락
  const hs = look.hairStyle || 'bald';
  if (hs !== 'bald') {
    const hair = look.hairHex || MAEUL.hairHex;
    B(HEAD + 0.035, 0.1, HEAD + 0.035, 0, hcy + HEAD / 2 - 0.035, 0, hair, HO);
    B(HEAD + 0.035, hs === 'bob' ? 0.31 : 0.19, 0.08, 0, hcy + 0.02, -HEAD / 2, hair, HO);
    const sideH = hs === 'short' ? 0.13 : hs === 'bowl' ? 0.22 : hs === 'wave' ? 0.17 : 0.3;
    B(0.075, sideH, HEAD * 0.72, -HEAD / 2, hcy + HEAD / 2 - sideH / 2 - 0.01, -0.02, hair, HO);
    B(0.075, sideH, HEAD * 0.72, HEAD / 2, hcy + HEAD / 2 - sideH / 2 - 0.01, -0.02, hair, HO);
    B(HEAD - 0.03, hs === 'bowl' ? 0.1 : 0.065, 0.06, 0, hcy + HEAD / 2 - (hs === 'bowl' ? 0.075 : 0.055), HEAD / 2 - 0.012, hair, HO);
    if (hs === 'wave') for (let i = 0; i < 3; i++) B(0.12, 0.095, 0.09, -0.11 + i * 0.11, hcy + HEAD / 2 - 0.09, HEAD / 2 - 0.005, hair, HO);
  }
  // 모자 (둥근 챙모 + 윗단추)
  if (look.capHex) {
    B(HEAD + 0.05, 0.15, HEAD + 0.05, 0, hcy + HEAD / 2 - 0.08, 0, look.capHex, HO);
    B(HEAD - 0.02, 0.045, 0.27, 0, headBase + HEAD + 0.045, HEAD / 2 + 0.125, c2dHex(look.capHex, 0.76), HO);
    B(0.09, 0.035, 0.09, 0, headBase + HEAD + 0.075, 0, c2dHex(look.capHex, 0.76), HO);
  }
  // v5.5.1: 검정 비니 포인트 (🥷 몰래 들어온 잼민이 변장 — 3D buildChar와 동일 비율)
  if (look.beanieHex) {
    B(HEAD + 0.06, 0.19, HEAD + 0.06, 0, hcy + 0.16, 0, look.beanieHex, HO);
    B(HEAD + 0.085, 0.055, HEAD + 0.085, 0, hcy + 0.102, 0, c2dHex(look.beanieHex, 0.72), HO);
  }
  // 안경테 (3D 프레임)
  if (look.glasses === 'black' || look.glasses === 'gold') {
    const gc = look.glasses === 'gold' ? '#ffd23f' : '#15151d';
    const GO = { px: 0, py: headBase, pz: 0, rx: headRx, emis: 0.9 };
    const gz = HEAD / 2 + 0.018, gy = hcy + 0.02;
    [-1, 1].forEach(function (sx) {
      const lx = sx * 0.095;
      B(0.135, 0.026, 0.032, lx, gy + 0.048, gz, gc, GO);
      B(0.135, 0.026, 0.032, lx, gy - 0.048, gz, gc, GO);
      B(0.026, 0.12, 0.032, lx - sx * 0.062, gy, gz, gc, GO);
      B(0.026, 0.12, 0.032, lx + sx * 0.062, gy, gz, gc, GO);
      B(0.024, 0.032, 0.34, sx * (HEAD / 2 + 0.006), gy + 0.028, 0.02, gc, GO);
    });
    B(0.06, 0.026, 0.032, 0, gy + 0.012, gz, gc, GO);
  }
  // 헤드셋 (알바·직원)
  if (c.kind === 'alba' || c.kind === 'staff') {
    const accN = (c.apronHex !== undefined && c.apronHex !== null) ? c.apronHex : 0x18c6d9;
    const accCss = '#' + ('000000' + (accN >>> 0).toString(16)).slice(-6);
    const GO = { px: 0, py: headBase, pz: 0, rx: headRx };
    B(HEAD + 0.05, 0.06, 0.14, 0, hcy + HEAD / 2 - 0.0, -0.02, '#1a1e2c', GO);
    [-1, 1].forEach(function (sx) {
      B(0.075, 0.16, 0.16, sx * (HEAD / 2 + 0.028), hcy + 0.015, 0, '#1a1e2c', GO);
      B(0.022, 0.07, 0.07, sx * (HEAD / 2 + 0.072), hcy + 0.015, 0, accCss, { px: 0, py: headBase, pz: 0, rx: headRx, emis: 0.95 });
    });
    B(0.2, 0.03, 0.03, 0.125, hcy - 0.09, HEAD / 2 - 0.02, '#1a1e2c', GO);
    B(0.06, 0.06, 0.06, 0.05, hcy - 0.125, HEAD / 2 + 0.02, accCss, { px: 0, py: headBase, pz: 0, rx: headRx, emis: 0.95 });
  }
  // 유니폼 앞치마 + 주머니 + 명찰
  if (c.apronHex !== undefined && c.apronHex !== null) {
    const ap = '#' + ('000000' + (c.apronHex >>> 0).toString(16)).slice(-6);
    const apD = c2dHex(ap, 0.7);
    B(0.464, 0.4495, 0.042, 0, 0.8468, 0.167, ap);
    B(0.464, 0.07, 0.05, 0, 1.0498, 0.167, apD);
    B(0.209, 0.0986, 0.022, 0, 0.7308, 0.191, apD);
    B(0.045, 0.24, 0.03, -0.15, torsoTop - 0.1, torsoD / 2 + 0.012, apD);
    B(0.045, 0.24, 0.03, 0.15, torsoTop - 0.1, torsoD / 2 + 0.012, apD);
    if (c.badge) B(0.24, 0.09, 0.012, 0, 0.9425, 0.195, '#fff3b0', { badge: c.badge });
  }
  // 들고 있는 서빙 쟁반 + 접시 (v6.0: 쟁반 최대 4개 멀티 서빙)
  const _cArr = (c.carryTray && c.carryTray.length) ? c.carryTray.slice(0, 4) : ((c.carry && c.carry.item) ? [c.carry] : []);
  if (_cArr.length) {
    B(0.56, 0.035, 0.4, 0, 1.26, 0.44, '#6b5233');
    B(0.6, 0.02, 0.44, 0, 1.235, 0.44, '#3a2a18');
  }

  // ---- 박스들을 yaw·관절 회전시켜 투영 → 보이는 면만 방향광 음영으로 ----
  const eyeX = _view.ex, eyeY = _view.ey, eyeZ = _view.ez;
  function xf(b, lx, ly, lz) {
    let x = b.cx + lx - b.px, y = b.cy + ly - b.py, z = b.cz + lz - b.pz;
    if (b.rz) { const c3 = Math.cos(b.rz), s3 = Math.sin(b.rz); const x2 = x * c3 - y * s3, y2 = x * s3 + y * c3; x = x2; y = y2; }
    if (b.rx) { const cc = Math.cos(b.rx), ss = Math.sin(b.rx); const y2 = y * cc - z * ss, z2 = y * ss + z * cc; y = y2; z = z2; }
    return toWorld(b.px + x, b.py + y, b.pz + z);
  }
  function nrm(b, nx, ny, nz) {
    let x = nx, y = ny, z = nz;
    if (b.rz) { const c3 = Math.cos(b.rz), s3 = Math.sin(b.rz); const x2 = x * c3 - y * s3, y2 = x * s3 + y * c3; x = x2; y = y2; }
    if (b.rx) { const cc = Math.cos(b.rx), ss = Math.sin(b.rx); const y2 = y * cc - z * ss, z2 = y * ss + z * cc; y = y2; z = z2; }
    return [x * cs + z * sn, y, -x * sn + z * cs];
  }
  const items = [];
  for (let bi = 0; bi < boxes.length; bi++) {
    const b = boxes[bi];
    const cw = xf(b, 0, 0, 0);
    const cpj = pp(cw.x, cw.y, cw.z);
    if (cpj.d < 0.35) continue;
    const faces = [];
    for (let fi = 0; fi < 6; fi++) {
      const F = BOX_FACES2D[fi];
      const n = nrm(b, F.n[0], F.n[1], F.n[2]);
      const fc = xf(b, F.n[0] * b.w / 2, F.n[1] * b.h / 2, F.n[2] * b.d / 2);
      if (n[0] * (eyeX - fc.x) + n[1] * (eyeY - fc.y) + n[2] * (eyeZ - fc.z) <= 0) continue;
      const pts = [];
      let dsum = 0;
      for (let q = 0; q < 4; q++) {
        const C = F.c[q];
        const pw = xf(b, C[0] * b.w / 2, C[1] * b.h / 2, C[2] * b.d / 2);
        const sp = pp(pw.x, pw.y, pw.z);
        pts.push(sp); dsum += sp.d;
      }
      faces.push({ pts: pts, d: dsum / 4, n: n, fi: fi });
    }
    if (!faces.length) continue;
    faces.sort(function (a, b2) { return b2.d - a.d; });
    items.push({ b: b, faces: faces, d: cpj.d });
  }
  items.sort(function (a, b2) { return b2.d - a.d; });
  // v5.1: 면마다 ① 어두운 베벨 림(바깥 쿼드) ② 안쪽으로 살짝 줄인 둥근 면 ③ 부드러운 하이라이트 ④ 얇고 낮은 투명도의 둥근 윤곽선
  const rimPx = Math.max(0.8, Math.min(2.4, 0.011 * kk));   // v5.3: 과한 베벨 제거 — 정통 R6 미세 베벨
  const radPx = Math.max(1.0, Math.min(4.6, 0.024 * kk));
  for (let i = 0; i < items.length; i++) {
    const it = items[i], b = it.b;
    for (let fi2 = 0; fi2 < it.faces.length; fi2++) {
      const f = it.faces[fi2];
      const ndl = Math.max(0, f.n[0] * LIGHT2D[0] + f.n[1] * LIGHT2D[1] + f.n[2] * LIGHT2D[2]);
      let lum = 0.56 + 0.44 * ndl + (f.n[1] > 0.5 ? 0.06 : 0);
      if (b.emis) lum = Math.max(lum, b.emis);
      const rimLum = b.emis ? 0.88 : 0.68;
      // ① 베벨 림 (바깥 쿼드를 부드러운 어두운 톤으로)
      fillPoly2D(ctx, f.pts, c2dShade(b.color, lum * rimLum));
      // ② 안쪽으로 살짝 줄인 둥근 면
      const inner = shrinkPoly2D(f.pts, rimPx);
      fillRoundPoly2D(ctx, inner, radPx, c2dShade(b.color, lum));
      // ③ 윗면·앞면 부드러운 하이라이트
      if ((f.n[1] > 0.5 || f.fi === 4) && !b.emis && !b.tex && !b.badge) {
        const hl = shrinkPoly2D(f.pts, rimPx * 2.4);
        ctx.save(); ctx.globalAlpha = f.n[1] > 0.5 ? 0.13 : 0.06;
        fillRoundPoly2D(ctx, hl, radPx * 0.8, '#ffffff'); ctx.restore();
      }
      if (f.fi === 4 && b.tex) drawQuadTexPath2D(ctx, b.tex, f.pts, inner, radPx);
      else if (f.fi === 4 && b.badge) drawQuadTexPath2D(ctx, b.badge, f.pts, inner, radPx);
      // ④ 부드러운 윤곽선 (얇게 + 낮은 투명도 + round join/cap)
      ctx.save();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      roundPolyPath2D(ctx, inner, radPx);
      ctx.strokeStyle = 'rgba(8,12,28,0.18)'; ctx.lineWidth = Math.max(0.75, 0.0075 * kk); ctx.stroke();
      ctx.restore();
    }
  }
  // 쟁반 위 음식 아이콘 (v6.0: 여러 개면 2×2로 나열)
  if (_cArr.length) {
    const _off = [[-0.14, 0.34], [0.14, 0.34], [-0.14, 0.52], [0.14, 0.52]];
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let _i = 0; _i < _cArr.length; _i++) {
      const _o = _cArr[_i]; if (!_o || !_o.item) continue;
      const pw = _cArr.length > 1 ? toWorld(_off[_i][0], 1.33, _off[_i][1]) : toWorld(0, 1.33, 0.44);
      const sp = pp(pw.x, pw.y, pw.z);
      ctx.font = Math.max(9, Math.round((_cArr.length > 1 ? 0.2 : 0.3) * sp.k)) + 'px sans-serif';
      ctx.fillText(_o.item.icon || '🍽️', sp.x, sp.y);
    }
    ctx.restore();
  }
  // 직원 이름표 (청소알바 / 조리알바 / 야간매니저)
  if (c.nameTag) {
    const tw = toWorld(0, 1.98, 0);
    const sp = pp(tw.x, tw.y, tw.z);
    if (sp.d > 0.5) {
      const fs = Math.max(9, Math.min(15, 0.24 * sp.k));
      ctx.save();
      ctx.font = '900 ' + fs + 'px "Jua", "Noto Sans CJK KR", sans-serif';
      const wTxt = ctx.measureText(c.nameTag).width + fs * 0.9, hTxt = fs * 1.5;
      rrPathOnly(ctx, sp.x - wTxt / 2, sp.y - hTxt, wTxt, hTxt, fs * 0.5);
      ctx.fillStyle = 'rgba(8,12,28,0.9)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = c.tagColor || '#35e7ff'; ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(c.nameTag, sp.x, sp.y - hTxt / 2 + 1);
      ctx.restore();
    }
  }
}

function drawDish2D(ctx, x, y, z, item, scale) {
  const p = pp(x, y, z);
  const k = p.k * (scale || 1);
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 0.02 * k, 0.17 * k, 0.09 * k, 0, 0, Math.PI * 2); ctx.fill();
  const cat = item ? item.cat : 'soup';
  if (cat === 'snack') {
    // v6.0: 과자 봉지 2D
    ctx.fillStyle = colorCss(item.color);
    ctx.fillRect(p.x - 0.12 * k, p.y - 0.32 * k, 0.24 * k, 0.32 * k);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(p.x - 0.12 * k, p.y - 0.24 * k, 0.24 * k, 0.055 * k);
    ctx.fillStyle = '#fff3b0'; ctx.fillRect(p.x - 0.06 * k, p.y - 0.17 * k, 0.12 * k, 0.1 * k);
  } else if (cat === 'drink') {
    ctx.fillStyle = (item && item.can) ? colorCss(item.color) : '#e8f0f8';
    ctx.beginPath(); ctx.ellipse(p.x, p.y - 0.11 * k, 0.08 * k, 0.11 * k, 0, 0, Math.PI * 2); ctx.fill();
    if (!item.can) {
      ctx.fillStyle = colorCss(item.color);
      ctx.beginPath(); ctx.ellipse(p.x, p.y - 0.1 * k, 0.06 * k, 0.085 * k, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f0f0f0'; ctx.beginPath(); ctx.ellipse(p.x, p.y - 0.22 * k, 0.085 * k, 0.03 * k, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = (cat === 'stir' || (item && item.mini === 'sotteok')) ? '#2a2118' : '#f2f2f2';
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.16 * k, 0.1 * k, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = item ? colorCss(item.color) : '#ffc94a';
    ctx.beginPath(); ctx.ellipse(p.x, p.y - 0.05 * k, 0.125 * k, 0.075 * k, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawChars2D(ctx, t) {
  const list = [];
  if (alba && alba.group && alba.group.visible !== false && alba.group.parent) {
    list.push({ kind: 'alba', group: alba.group, refs: alba.refs, look: albaLook, carry: alba.carry, carryTray: alba.carryTray, apronHex: 0x18c6d9, badge: alba.refs && alba.refs.badgeCanvas });
  }
  for (let i = 0; i < S.guests.length; i++) {
    const g = S.guests[i];
    if (g.group && g.group.parent) list.push({ kind: 'guest', group: g.group, refs: g.refs, look: (g.data && g.data.look) || MAEUL });
  }
  for (let i = 0; i < W.seats.length; i++) {
    const seat = W.seats[i], c = seat.customer;
    if (c && c.group && c.group.parent) list.push({ kind: 'seat', group: c.group, refs: c.refs, look: c.look || (c.data && c.data.look) || MAEUL, seated: seat.state !== 'entering', apronHex: c.refs && c.refs.apronHex, badge: c.refs && c.refs.badgeCanvas });
  }
  for (let i = 0; i < S.leavers.length; i++) {
    const c = S.leavers[i];
    if (c.group && c.group.parent) list.push({ kind: 'leaver', group: c.group, refs: c.refs, look: c.look || MAEUL, apronHex: c.refs && c.refs.apronHex, badge: c.refs && c.refs.badgeCanvas });
  }
  // v5: 고용 직원 (청소알바 · 조리알바 · 야간매니저) — 유니폼 색 + 이름표
  for (let i = 0; i < (S.staff || []).length; i++) {
    const st = S.staff[i];
    if (st.group && st.group.parent) list.push({ kind: 'staff', group: st.group, refs: st.refs, look: st.look, carry: st.carry, apronHex: st.def.apron, badge: st.refs && st.refs.badgeCanvas, nameTag: st.tag, tagColor: st.def.tagColor });
  }
  for (let i = 0; i < list.length; i++) { const gpp = list[i].group.position; list[i].p = pp(gpp.x, 0, gpp.z); }
  list.sort(function (a, b) { return b.p.d - a.p.d; });
  for (let i = 0; i < list.length; i++) {
    const gs = (list[i].group.scale && list[i].group.scale.x) || 1;
    if (gs !== 1) {
      // v5.5: 작은 체형(잼민이) — 기준점(발) 중심으로 축소해 그림
      const b = list[i].p;
      ctx.save(); ctx.translate(b.x, b.y); ctx.scale(gs, gs); ctx.translate(-b.x, -b.y);
      drawChar2D(ctx, list[i], t);
      ctx.restore();
    } else drawChar2D(ctx, list[i], t);
  }
}

function drawPools2D(ctx) {
  const pools = [PuffPool, BubblePool, BitPool, SparkPool];
  for (let pi = 0; pi < pools.length; pi++) {
    const pl = pools[pi];
    if (!pl || !pl.list) continue;
    let img = null;
    try {
      const u = pl.pts && pl.pts.material && pl.pts.material.uniforms;
      const m = u && u.map ? u.map.value : null;
      img = m ? m.image : null;
    } catch (e) { img = null; }
    const list = pl.list;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (!(p.life > 0) || !(p.alpha > 0.015)) continue;
      const q = pp(p.x, p.y, p.z);
      if (q.d < 0.5) continue;
      const rad = Math.max(1, p.size * q.k * 0.5);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
      if (img && img.width) ctx.drawImage(img, q.x - rad, q.y - rad, rad * 2, rad * 2);
      else {
        ctx.fillStyle = 'rgba(' + Math.round(p.r * 255) + ',' + Math.round(p.g * 255) + ',' + Math.round(p.b * 255) + ',1)';
        ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }
}

function draw2DDynamic(ctx, t) {
  const seatsArr = W.seats || [];
  for (let i = 0; i < seatsArr.length; i++) drawSeatDyn2D(ctx, seatsArr[i], t);
  // v6.0: 🚬 흡연실 유리문(열림/닫힘) + 꽁초 + 💨 먼지 뭉치
  try {
    const SM = L.smoke;
    if (SM) {
      if (!W.smoke || !W.smoke.doorOpen) {
        fillPoly2D(ctx, [pp(SM.x0 - 0.03, 0, SM.doorZ0), pp(SM.x0 - 0.03, 0, SM.doorZ1), pp(SM.x0 - 0.03, 1.64, SM.doorZ1), pp(SM.x0 - 0.03, 1.64, SM.doorZ0)], 'rgba(255,196,107,0.24)');
        strokePoly2D(ctx, [pp(SM.x0 - 0.03, 0, SM.doorZ0), pp(SM.x0 - 0.03, 0, SM.doorZ1), pp(SM.x0 - 0.03, 1.64, SM.doorZ1), pp(SM.x0 - 0.03, 1.64, SM.doorZ0)], 'rgba(255,210,63,0.85)', 2);
      } else {
        glowLine2D(ctx, SM.x0, 0.06, SM.doorZ0, SM.x0, 0.06, SM.doorZ1, 'rgba(255,120,80,0.95)', 3, 8);
        const q = pp(SM.x0, 1.1, (SM.doorZ0 + SM.doorZ1) / 2);
        if (q.d > 0.4) {
          ctx.save(); ctx.font = '900 ' + Math.max(9, Math.round(0.2 * q.k)) + 'px "Jua","Noto Sans CJK KR",sans-serif';
          ctx.fillStyle = '#ffb3a0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('문 열림!', q.x, q.y); ctx.restore();
        }
      }
      if (W.smokeButts && W.smokeButts.visible) {
        for (let bi = 0; bi < SM.buttSpots.length; bi++) {
          const bp = SM.buttSpots[bi]; const q = pp(bp.x, 0.14, bp.z); if (q.d < 0.4) continue;
          ctx.save(); ctx.font = Math.max(8, Math.round(0.24 * q.k)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🚬', q.x, q.y); ctx.restore();
        }
      }
    }
    if (S.dust) for (let di = 0; di < S.dust.length; di++) {
      const dd = S.dust[di]; const q = pp(dd.x, 0.12, dd.z); if (q.d < 0.4) continue;
      const kk = q.k;
      ctx.save();
      ctx.fillStyle = 'rgba(154,162,180,0.92)';
      ctx.beginPath(); ctx.ellipse(q.x, q.y, 0.22 * kk, 0.1 * kk, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(q.x + 0.15 * kk, q.y - 0.02 * kk, 0.13 * kk, 0.07 * kk, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(q.x - 0.13 * kk, q.y + 0.01 * kk, 0.11 * kk, 0.06 * kk, 0, 0, Math.PI * 2); ctx.fill();
      ctx.font = Math.max(8, Math.round(0.2 * kk)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('💨', q.x, q.y - 0.2 * kk);
      ctx.restore();
    }
  } catch (e) {}
  // 22:00 CUT 네온 (야간에만)
  if (S.night && W.tex2d && W.tex2d.cut) {
    const cp2 = W.cutPos || { x: -1.5, y: 2.5, z: L.lWallZ + 0.1 };
    drawTexQuad2D(ctx, W.tex2d.cut, cp2.x - 1.15, cp2.x + 1.15, cp2.y + 0.22, cp2.y - 0.22, cp2.z, 0.98);
  }
  // 화구 불빛 + 김
  const burners = W.burners || [];
  for (let bi = 0; bi < burners.length; bi++) {
    const b = burners[bi];
    const glow = (b.glowMat && b.glowMat.opacity) || 0;
    if (glow > 0.02) {
      const c = pp(b.x, 0.99, b.z);
      ctx.save();
      ctx.globalAlpha = Math.min(1, glow);
      const g3 = ctx.createRadialGradient(c.x, c.y, 1, c.x, c.y, 0.44 * c.k);
      g3.addColorStop(0, '#ffd27a'); g3.addColorStop(0.45, '#ff7a1a'); g3.addColorStop(1, 'rgba(255,90,0,0)');
      ctx.fillStyle = g3; ctx.beginPath(); ctx.arc(c.x, c.y, 0.44 * c.k, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    const sOp = (b.steam && b.steam.material) ? b.steam.material.opacity : 0;
    if (sOp > 0.02 && b.steamPos) {
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.9)';
      for (let k = 0; k < b.steamCount; k++) {
        const oy = b.steamPos[k * 3 + 1];
        const a = sOp * (1 - oy / 1.1) * 0.85;
        if (a <= 0.02) continue;
        const q = pp(b.x + b.steamPos[k * 3], 1.14 + oy, b.z + b.steamPos[k * 3 + 2]);
        ctx.globalAlpha = Math.max(0, Math.min(1, a));
        ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(1.5, 0.11 * q.k), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }
  // 트레이에 올려진 완성 접시
  for (let i = 0; i < 3; i++) {
    const o = S.orders.find(function (x) { return x.status === 'ready' && x.traySlot === i; });
    if (o) { const tp = L.traySlots[i]; drawDish2D(ctx, tp.x, 1.0, tp.z, o.item, 0.9); }
  }
  // 캐릭터
  drawChars2D(ctx, t);
  // v5.3: 책상 뒤(북쪽)에 선 캐릭터는 책상에 가려지도록 — COLLIDERS 발판 기준 깊이 정렬
  drawSeatOccluders2D(ctx, t);
  // 조리/식사 파티클
  drawPools2D(ctx);
}

function draw2DFrame() {
  if (!R2D.cv || !R2D.ctx) return;
  const ctx = R2D.ctx;
  if (R2D.staticKey !== _view.key + '|' + Unlock.sig() || !R2D.staticCv) buildStatic2D();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  if (R2D.staticCv) ctx.drawImage(R2D.staticCv, 0, 0);
  ctx.setTransform(R2D.dpr, 0, 0, R2D.dpr, 0, 0);
  draw2DDynamic(ctx, S.tNow || 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  if (R2D.frontCv) ctx.drawImage(R2D.frontCv, 0, 0);
}

/* ---------------------------------------------------------
   2D 모드 탭 판정 (미니 레이캐스터 — THREE 없이도 동작)
   --------------------------------------------------------- */
function objWorldPos2D(o) {
  let x = 0, y = 0, z = 0, cur = o, guard = 0;
  while (cur && guard++ < 16) {
    if (cur.position) { x += cur.position.x || 0; y += cur.position.y || 0; z += cur.position.z || 0; }
    cur = cur.parent;
  }
  return { x: x, y: y, z: z };
}
function screenToFloor2D(cx, cy) {
  const v = _view;
  const nx = (cx / v.w) * 2 - 1;
  const ny = -((cy / v.h) * 2 - 1);
  const dx = v.fx + v.rx * nx * v.tanH + v.ux * ny * v.tanV;
  const dy = v.fy + v.ry * nx * v.tanH + v.uy * ny * v.tanV;
  const dz = v.fz + v.rz * nx * v.tanH + v.uz * ny * v.tanV;
  if (Math.abs(dy) < 1e-6) return null;
  const tt = -v.ey / dy;
  if (tt <= 0) return null;
  return { x: v.ex + dx * tt, z: v.ez + dz * tt };
}
function handleTap2D(cx, cy) {
  pruneHitTargets();
  let best = null, bestD = 1e9;
  for (let i = 0; i < W.hitTargets.length; i++) {
    const m = W.hitTargets[i];
    const it = m.userData && m.userData.interact;
    if (!it) continue;
    let root = m, guard = 0;
    while (root.parent && guard++ < 20) root = root.parent;
    if (root !== scene) continue;
    const wp = objWorldPos2D(m);
    const g = (m.geometry && m.geometry.parameters) ? m.geometry.parameters : {};
    const hw = (g.width || 0.72) / 2, hh = (g.height || 1.5) / 2, hd = (g.depth || 0.72) / 2;
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, dsum = 0, cnt = 0;
    for (let sx = -1; sx <= 1; sx += 2) for (let sy = -1; sy <= 1; sy += 2) for (let sz = -1; sz <= 1; sz += 2) {
      const p = pp(wp.x + sx * hw, wp.y + sy * hh, wp.z + sz * hd);
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      dsum += p.d; cnt++;
    }
    if (cx >= minX && cx <= maxX && cy >= minY && cy <= maxY) {
      const score = dsum / Math.max(1, cnt) - (it.kind === 'guest' ? 200 : 0);
      if (score < bestD) { bestD = score; best = it; }
    }
  }
  if (best) {
    if (best.kind === 'seat') { seatTap(S.seats[best.seatId - 1]); return; }
    if (best.kind === 'guest') {
      const g2 = S.guests.find(function (x) { return x.id === best.guestId; });
      if (g2) guestTap(g2);
      return;
    }
    if (best.kind === 'station') { stationTap(); return; }
    if (best.kind === 'door') { doorTap(); return; }
    if (best.kind === 'kiosk') { kioskTap(); return; }
    if (best.kind === 'counter' || best.kind === 'pos') { counterTap(); return; }
    if (best.kind === 'smoke') { smokeTap(); return; }
  }
  // v5.2: 빈 바닥 탭 → 아무 일도 없음! (클릭 이동·리플 완전 제거)
}

/* =========================================================
   월드 애니메이션 & 메인 루프
   ========================================================= */
function animateWorld(t) {
  // v5: 손에 든 쟁반(3D) — 들고 있는 음식에 맞춰 접시 갱신 + 쟁반 수평 유지
  try {
    const whoList = [alba].concat(S.staff || []);
    for (let wi = 0; wi < whoList.length; wi++) {
      const w = whoList[wi]; if (!w || !w.refs) continue;
      syncTray(w);
      if (w.refs.carryTray && w.refs.armR) w.refs.carryTray.rotation.x = -(w.refs.armR.rotation.x || 0);
    }
  } catch (e) {}
  for (let i = 0; i < W.rgbMats.length; i++) {
    const r = W.rgbMats[i];
    const h = (t * r.speed + r.phase) % 1;
    r.mat.emissive.setHSL(h, 1, 0.55);
  }
  for (let i = 0; i < W.neonMats.length; i++) {
    const n = W.neonMats[i];
    if (n.mat.transparent && n.mat.opacity !== undefined) {
      let f = 0.9 + Math.sin(t * 7 + n.phase * 3) * 0.06 + Math.sin(t * 23 + n.phase) * 0.03;
      if (n.seatId) { const sl = W.seats[n.seatId - 1]; if (sl && sl.locked) f = 0.22; }
      n.mat.opacity = clamp(f, 0, 1);
    }
  }
}

let lastT = performance.now();
let demoTime = 0;
let started = false;

let glRenderFails = 0;
let frameErrShown = false;
/* v3 워치독: WebGL 컨텍스트는 있는데 화면이 텅 비어 그리는 경우(오류 없이 빈 캔버스)를
   몇 프레임 뒤 픽셀 샘플로 확인해 Canvas2D 폴백으로 자동 전환 */
const glProbe = { done: false, blank: 0, lastS: -99 };
function probeGLAfterRender() {
  if (glProbe.done || R2D.active || !renderer) return;
  if (S.mode !== 'playing' || S.time < 0.9) return;
  if (S.time - glProbe.lastS < 0.4) return;
  glProbe.lastS = S.time;
  let blank = false;
  try {
    const gl = renderer.getContext();
    if (!gl || !gl.readPixels) { glProbe.done = true; return; }
    const w = gl.drawingBufferWidth | 0, h = gl.drawingBufferHeight | 0;
    if (!w || !h) blank = true;
    else {
      if (glProbe.px === undefined) glProbe.px = new Uint8Array(4);
      const px = glProbe.px;
      let r0 = -1, g0 = -1, b0 = -1, diff = 0;
      for (let gy = 1; gy <= 7; gy++) {
        for (let gx = 1; gx <= 4; gx++) {
          gl.readPixels(Math.floor(w * gx / 5), Math.floor(h * gy / 8), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          if (r0 < 0) { r0 = px[0]; g0 = px[1]; b0 = px[2]; }
          else if (px[0] !== r0 || px[1] !== g0 || px[2] !== b0) diff++;
        }
      }
      if (diff < 2) blank = true;
    }
  } catch (e) { glProbe.done = true; return; }
  if (blank) {
    glProbe.blank++;
    if (glProbe.blank >= 3) { glProbe.done = true; use2D('BLANK_GL'); }
  } else {
    glProbe.done = true;
  }
}
function frame(now) {
  if (!started) return;
  try { requestAnimationFrame(frame); } catch (e) {}
  let dt = (now - lastT) / 1000;
  lastT = now;
  if (!(dt > 0)) dt = 0;
  if (dt > 0.1) dt = 0.1;
  S.tNow = now / 1000;
  try {
    animateWorld(S.tNow);

    if (S.mode === 'playing') {
      if (S.modal && joy.active) joyReset();   // v5.2: 모달이 열리면 조이스틱 무조건 중립 복귀
      if (S.modal === 'id') {
        updateIDTimer(dt);
      } else if (S.modal === 'cook') {
        updateCook(dt);
      } else if (S.modal === 'repair') {
        updateRepair(dt);   // v5.2: 직접 수리 미니게임
      } else if (S.modal === 'snack') {
        updateSnack(dt);         // v6.0: 🍿 과자 빠른 서빙 미니게임
      } else if (S.modal === 'villain') {
        updateVillainMini(dt);   // v5.5: 진상 빌런 대응 미니게임
      } else if (!S.modal) {
        S.time += dt;
        // v6.0: ⚡ 부스터 타이머 + 네온 트레일 파티클
        if (S.boostT > 0) {
          S.boostT = Math.max(0, S.boostT - dt);
          S.boostFxT -= dt;
          if (S.boostFxT <= 0) {
            S.boostFxT = 0.07;
            try {
              if (SparkPool) SparkPool.spawn({ x: alba.x + rnd(-0.18, 0.18), y: rnd(0.12, 0.95), z: alba.z + rnd(-0.18, 0.18), vx: rnd(-0.12, 0.12), vy: rnd(0.12, 0.5), vz: rnd(-0.12, 0.12), size: rnd(0.28, 0.5), grow: -0.22, life: rnd(0.3, 0.55), r: 0.35, g: 0.95, b: 1, a: 1 });
            } catch (e) {}
          }
          if (S.boostT <= 0.001) { try { toast('⚡ 부스터 종료!', '', 900); } catch (e) {} refreshUseBar(); }
        }
        // v4: 22:00 정각 → "10시가 되었습니다" 방송 + 안 나간 손님 전수 검사
        if (!S.tenPMDone && gameMinutesAt(S.time) >= (S.cfg.nightMin || TIME_SCALE.nightMin)) triggerTenPM();
        // 손님 입장
        S.guestTimer -= dt;
        if (S.guestTimer <= 0) {
          const gCap = S.night ? Math.min(3, S.cfg.maxGuests) : S.cfg.maxGuests;   // v6.0 (#15651): 주간 4명 · 야간 신분증 검사 시간대 3명
          if (S.guests.length < gCap) {
            spawnGuest();
            S.guestTimer = S.cfg.guestInterval * rnd(0.82, 1.18) * zoneGap('guestGap');
          } else {
            // 입구가 가득 차도 빈자리 대기(passed) 손님을 먼저 좌석으로 보내 자리를 비워준다
            try { trySeatPassedGuests(); } catch (e) {}
            S.guestTimer = 0.9;
          }
        }
        if (S.mode === 'playing') updateWatchdog(dt);   // v6.0 (#15651): 유령·고착 NPC 안전 워치독
        // 진상 발생
        S.angryTimer -= dt;
        if (S.angryTimer <= 0) {
          trySpawnAngry();
          S.angryTimer = S.cfg.angryInterval * rnd(0.85, 1.2) * zoneGap('angryGap');
        }
        // 알바 이동 / 행동
        const mv = getMoveVector();
        if (mv.mag > 0.22) manualMoveAlba(mv, dt);
        else updateAlba(dt);
        // v5: 민원 타이머 · 고용 직원 AI · POS UI 갱신
        if (S.mode === 'playing') updateComplaints(dt);
        if (S.mode === 'playing') updateStaff(dt);
        if (S.mode === 'playing') updateDust(dt);       // v6.0: 💨 먼지 쌓임
        if (S.mode === 'playing') updateSmokeRoom(dt);  // v6.0: 🚬 흡연실 전용 빌런
        if (S.mode === 'playing') posTick(dt);
        // 손님/주방
        updateGuests(dt);
        if (S.mode === 'playing') updateLeavers(dt);
        if (S.mode === 'playing') updateSeats(dt);
        if (S.mode === 'playing') updateBurners(dt);
        if (S.mode === 'playing') {
          updateActionButton();
          updateBubbles();
          updateHudFrame();
          updateCameraFollow(dt);
        }
        if (S.mode === 'playing' && S.time >= S.cfg.shiftLen) endShift('done');
      }
    } else if (S.mode === 'title') {
      demoTime += dt;
      updateDemo(dt);
      updateBurners(dt);
      updateCameraFollow(dt);
    }
    updateParticles(dt);
    updateBubblePositions();
    updateFloats(dt);
    if (R2D.active) {
      // v3: Canvas2D 쿼터뷰 폴백 렌더러
      try { draw2DFrame(); }
      catch (err) {
        if (R2D.drawErr < 3) { R2D.drawErr++; bootErrors.push('2d:' + (err && err.message)); }
      }
    } else if (renderer && !renderBroken) {
      try {
        renderer.render(scene, camera);
        glRenderFails = 0;
        probeGLAfterRender();
      } catch (err) {
        glRenderFails++;
        const msg = (err && err.message) ? err.message : String(err);
        bootErrors.push('render:' + msg);
        if (glRenderFails === 1 && renderer.shadowMap && renderer.shadowMap.enabled) {
          // 1차 강등: 소프트 섀도 끄고 한 번 더 기회를 줌
          try { renderer.shadowMap.enabled = false; dirLight.castShadow = false; } catch (e) {}
          if (glFailDetail.indexOf('shadow-off') < 0) glFailDetail += ' shadow-off';
        } else {
          renderBroken = true;
          use2D('RENDER_ERR: ' + String(msg).replace(/\s+/g, ' ').slice(0, 44));
        }
      }
    }
  } catch (err) {
    if (!frameErrShown) {
      frameErrShown = true;
      bootErrors.push('frame:' + (err && err.message));
      showErr('실행 오류: ' + (err && err.message ? err.message : err));
    }
  }
}

/* =========================================================
   v5.6: 👤 로그인(클라우드 저장 · 자동 동기화) + 🏆 실시간 공유 랭킹 — 🌙 버틴 일수 · 💰 부유도
   - API: PCBANG_API (Render 평생 무료 서버 https://cookie-cat-adventure.onrender.com 의 /api/pcbang/* PC방 전용 API)
   - 게스트 플레이 가능: 로그인 전에는 네트워크를 전혀 쓰지 않고 이 기기의 localStorage 에만 저장
   - 로그인하면: 로컬 ↔ 클라우드 진행도를 안전하게 병합(최고기록 MAX · 고용/해금 합집합) → 자동 저장
     · 🌙 버틴 일수(best_nights) = 최고 일차 (pcbang_best_day)
     · 💰 부유도(best_money)  = 누적 벌어들인 돈 (pcbang_total_pay)
   - 네트워크 오류 · 오프라인(file://) · 타임아웃은 전부 조용히 무시 — 게임은 절대 멈추지 않음
   ========================================================= */
const PCBANG_API = 'https://cookie-cat-adventure.onrender.com/api/pcbang';
var PCBANG_SYNC = null;

// localStorage 의 진행도 키가 바뀌면(정산·구매·해금·초기화 …) 자동으로 디바운스 저장 예약
function onProgressChanged(key) {
  try {
    if (!PCBANG_SYNC) return;
    if (key === K.BEST_DAY || key === K.TOTAL_PAY || key === K.BEST_PAY || key === K.WALLET ||
        key === K.STAFF || key === K.BANNER || key === K.UNLOCK ||
        key === K.DAY || key === K.MODE || key === K.PCUP || key === K.BOOSTER || key === K.CHUNGSHIM || key === K.SPRAY) PCBANG_SYNC.schedule();
  } catch (e) {}
}

var PCBANG = (function () {
  'use strict';
  const AUTH_KEY = 'pcbang_auth';
  const API_TIMEOUT = 7000;
  const API_RETRY_TIMEOUT = 28000;   // v6.0.1: Render 무료 서버 콜드 스타트 대비 — 타임아웃 시 한 번 더 길게 재시도
  const OVERLAYS = ['auth', 'profile', 'rank'];
  let auth = null;                 // { token, username, display_name }
  let inited = false;
  let authMode = 'login';
  let authBusy = false;
  let authFromRank = false;
  let baseModal = null;            // 오버레이(로그인/프로필/랭킹) 아래 깔린 원래 모달(예: settle)
  let syncTimer = null;
  let syncing = false;
  let pendingSave = false;
  let lastSync = { state: 'idle', at: 0, msg: '' };
  let rank = { sort: 'nights', rows: [], total: 0, loadedAt: 0, loading: false, error: '' };
  // v6.0.8: 🔓 로그인은 선택(게스트 환영!) + 📴 로그인 실패/오프라인 시 임시 출근 + 🔐 자동 로그인
  let startGate = false;            // 출근하려고 열린 로그인 모달인지 (로그인·회원가입 완료 시 자동 출근)
  let startCb = null;               // 로그인 완료 후 실행할 시작 콜백 (출근하기 / 다음 날 / 재도전)
  let offlineBypassUsed = false;    // 서버 장애/오프라인일 때만 허용하는 임시 오프라인 출근 (세션 동안만 유지)

  function escHtml(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtWhen(ts) {
    if (!ts) return '';
    try { const d = new Date(ts * 1000); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); } catch (e) { return ''; }
  }
  function fmtInt(n, low, high) {
    n = Math.round(Number(n));
    if (!isFinite(n)) n = low;
    return Math.max(low, Math.min(high, n));
  }

  /* ---------------- 인증 저장 (localStorage['pcbang_auth']) ---------------- */
  function readAuth() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return null;
      const o = JSON.parse(raw);
      if (o && typeof o.token === 'string' && o.token && typeof o.username === 'string' && o.username) {
        return { token: o.token, username: o.username, display_name: (typeof o.display_name === 'string' && o.display_name) ? o.display_name : o.username };
      }
    } catch (e) {}
    return null;
  }
  function writeAuth(a) {
    auth = a || null;
    try {
      if (auth) localStorage.setItem(AUTH_KEY, JSON.stringify({ token: auth.token, username: auth.username, display_name: auth.display_name }));
      else localStorage.removeItem(AUTH_KEY);
    } catch (e) {}
    updateAuthChip();
  }
  function updateAuthChip() {
    const lbl = $('auth-chip-lbl'), chip = $('btn-auth-chip');
    // v6.0.8: ⚠️ 비로그인 삭제 위험 경고 배너 — 비로그인(게스트) 상태일 때만 표시, 로그인하면 자동 숨김!
    const gw = $('guest-warn');
    if (gw) gw.classList.toggle('hidden', !!auth);
    if (lbl) lbl.textContent = auth ? auth.display_name : '로그인';
    if (chip) {
      chip.classList.toggle('on', !!auth);
      chip.setAttribute('aria-label', auth ? ('내 프로필 · ' + auth.display_name) : '로그인');
      chip.setAttribute('title', auth ? ('로그인됨 · @' + auth.username) : '로그인 · 회원가입');
    }
  }

  /* ---------------- 진행도 스냅샷 · 병합 ---------------- */
  function localProgress() {
    const hired = loadHired();
    const hid = SHOP.filter(function (d) { return !!hired[d.id]; }).map(function (d) { return d.id; });
    let unlocked = ['A', 'B', 'C', 'D'].filter(function (k) { return !!Unlock.state[k]; });
    if (unlocked.indexOf('A') < 0) unlocked.unshift('A');
    return {
      best_nights: fmtInt(store.getNum(K.BEST_DAY, 0), 0, 9999),
      best_money: fmtInt(store.getNum(K.TOTAL_PAY, 0), 0, 1000000000000),
      wallet: fmtInt(Wallet.get(), 0, 1000000000000),
      hired: hid,
      unlock: unlocked.join(','),
      // v6.0+ (#15531): 게스트 → 계정 이어받기 — 일차·최고 하루 수령액(best_pay)·PC 업그레이드·소모품·모드까지 전부 함께 업로드!
      //  (서버 스키마가 아직 모르는 필드는 서버가 조용히 무시하고, 아는 필드는 그대로 저장된다)
      day: fmtInt(store.getNum(K.DAY, 1), 1, 9999),
      best_pay: fmtInt(store.getNum(K.BEST_PAY, 0), 0, 1000000000000),
      pc_upgrade: fmtInt(PcUpgrade.level(), 0, PC_UPGRADE_MAX),
      booster: fmtInt(Items.get(K.BOOSTER), 0, 99),
      chungshim: fmtInt(Items.get(K.CHUNGSHIM), 0, 99),
      spray: fmtInt(Items.get(K.SPRAY), 0, 99),
      mode: String(selectedModeId())
    };
  }
  // 클라우드 진행도를 로컬에 안전 병합: 최고기록은 MAX, 고용 직원·해금 구역은 합집합
  function applyCloud(p) {
    if (!p || typeof p !== 'object') return;
    const nights = fmtInt(p.best_nights, 0, 9999);
    const money = fmtInt(p.best_money, 0, 1000000000000);
    const wallet = fmtInt(p.wallet, 0, 1000000000000);
    if (nights > store.getNum(K.BEST_DAY, 0)) store.set(K.BEST_DAY, nights);
    if (money > store.getNum(K.TOTAL_PAY, 0)) store.set(K.TOTAL_PAY, money);
    if (wallet > Wallet.get()) Wallet.set(wallet);
    // 고용 직원 합집합 (cleaner · cook · manager · banner)
    const h = loadHired();
    let hChanged = false;
    (Array.isArray(p.hired) ? p.hired : []).forEach(function (id) {
      if (typeof id === 'string' && SHOP_BY_ID[id] && !h[id]) { h[id] = true; hChanged = true; }
    });
    if (hChanged) saveHired(h);
    // 해금 좌석 구역(A~D) 합집합
    const u = Unlock.load();
    let uChanged = false;
    String(p.unlock === undefined || p.unlock === null ? '' : p.unlock).split(',').forEach(function (x) {
      x = x.trim().toUpperCase();
      if (u.hasOwnProperty(x) && !u[x]) { u[x] = true; uChanged = true; }
    });
    if (uChanged) { Unlock.state = u; Unlock.save(); }
    Unlock.load();
    // v6.0+ (#15531): 일차 · 최고 하루 수령액(best_pay) · PC 업그레이드 · 소모품 — 클라우드 값이 더 클 때만 반영(게스트 기록은 절대 줄지 않음)
    try {
      if (typeof p.day === 'number') { const cd = fmtInt(p.day, 1, 9999); if (cd > store.getNum(K.DAY, 1)) store.set(K.DAY, cd); }
      if (typeof p.best_pay === 'number') { const bp = fmtInt(p.best_pay, 0, 1000000000000); if (bp > store.getNum(K.BEST_PAY, 0)) store.set(K.BEST_PAY, bp); }
      if (typeof p.pc_upgrade === 'number') { const lv = fmtInt(p.pc_upgrade, 0, PC_UPGRADE_MAX); if (lv > PcUpgrade.level()) store.set(K.PCUP, lv); }
      if (typeof p.booster === 'number') { const v = fmtInt(p.booster, 0, 99); if (v > Items.get(K.BOOSTER)) store.set(K.BOOSTER, v); }
      if (typeof p.chungshim === 'number') { const v = fmtInt(p.chungshim, 0, 99); if (v > Items.get(K.CHUNGSHIM)) store.set(K.CHUNGSHIM, v); }
      if (typeof p.spray === 'number') { const v = fmtInt(p.spray, 0, 99); if (v > Items.get(K.SPRAY)) store.set(K.SPRAY, v); }
      if (typeof p.mode === 'string' && (p.mode === 'night' || p.mode === 'fullday' || p.mode === 'endless' || p.mode === 'kidmode')) {
        // 모드는 로컬 선택을 우선 유지 (다른 기기에서 로그인해도 게스트가 고른 모드를 덮어쓰지 않음)
      }
    } catch (e) {}
    try { refreshUseBar(); } catch (e) {}
    try { applyAllSeatLocks(); } catch (e) {}
    S.hired = loadHired();
    S.pcBoost = !!S.hired.banner;
    if (S.pcBoost && S.cfg) S.cfg.pcRatePerHour = Math.round(TIME_SCALE.pcRatePerHour * 4 / 3);   // v6.0.5: ₩1,500 × 4/3 = 정확히 ₩2,000/h
    S.wallet = Wallet.get();
    _posWalletShown = -1;
    try {
      if (S.mode === 'title') refreshTitleStats();
      else if (S.mode === 'playing') updatePosUi();
    } catch (e) {}
    try { if (S.modal === 'profile') renderProfile(); } catch (e) {}
  }

  /* ---------------- 네트워크 (실패해도 절대 throw 하지 않음) ---------------- */
  function api(path, opts) {
    opts = opts || {};
    const method = opts.method || 'GET';
    const headers = {};
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    if (auth && auth.token && opts.auth !== false) headers['Authorization'] = 'Bearer ' + auth.token;
    function attempt(timeoutMs) {
      let ctrl = null, timer = null, timedOut = false;
      try {
        if (typeof AbortController === 'function') {
          ctrl = new AbortController();
          timer = setTimeout(function () { timedOut = true; try { ctrl.abort(); } catch (e) {} }, timeoutMs);
        }
      } catch (e) { ctrl = null; }
      const init = { method: method, headers: headers, cache: 'no-store' };
      if (ctrl) init.signal = ctrl.signal;
      if (opts.body !== undefined) init.body = JSON.stringify(opts.body);
      let pr;
      try { pr = fetch(PCBANG_API + path, init); } catch (e) { pr = Promise.reject(e); }
      return pr.then(function (res) {
        if (timer) clearTimeout(timer);
        return res.text().then(function (txt) {
          let data = null;
          try { data = txt ? JSON.parse(txt) : null; } catch (e) {}
          data = (data && typeof data === 'object') ? data : {};
          return { status: res.status, ok: !!(res.ok && data.ok), data: data, net: false };
        });
      }).catch(function (err) {
        if (timer) clearTimeout(timer);
        return { status: 0, ok: false, data: {}, net: true, timeout: timedOut, error: (err && err.message) ? String(err.message) : 'network' };
      });
    }
    // v6.0.1: 타임아웃(콜드 스타트)이면 한 번 더 길게 재시도 — 단 가입(/register)은 중복 요청 방지를 위해 재시도하지 않음
    return attempt(API_TIMEOUT).then(function (r) {
      if (r.net && r.timeout && path !== '/register') return attempt(API_RETRY_TIMEOUT);
      return r;
    });
  }

  /* ---------------- 동기화 상태 · 자동 저장 ---------------- */
  function setSync(state, msg) {
    lastSync = { state: state, at: Date.now(), msg: msg || '' };
    renderProfileSync();
  }
  function schedule(ms) {
    if (!auth || !auth.token) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { syncTimer = null; pushSave(); }, ms === undefined ? 700 : ms);
  }
  function pushSave() {
    if (!auth || !auth.token) return Promise.resolve(null);
    if (syncing) { pendingSave = true; return Promise.resolve(null); }
    syncing = true;
    setSync('syncing', '☁️ 클라우드 동기화 중…');
    const body = localProgress();
    return api('/save', { method: 'POST', body: body }).then(function (r) {
      syncing = false;
      if (r.net) {
        setSync('err', '📴 오프라인이에요 — 기록은 이 기기에 저장돼요');
      } else if (r.ok) {
        const up = r.data.progress || {};
        setSync('ok', '☁️ 클라우드 동기화 완료 · ' + fmtWhen(up.updated_at ? up.updated_at : Math.floor(Date.now() / 1000)));
        try { applyCloud(up); } catch (e) {}
        rank.loadedAt = 0;
        // 랭킹 모달이 열려 있으면 방금 저장한 기록으로 목록을 새로고침
        try { if (S.modal === 'rank') loadRank(true); } catch (e) {}
      } else if (r.status === 401) {
        handleBadToken();
      } else {
        setSync('err', (r.data && r.data.message) ? ('⚠️ ' + r.data.message) : '⚠️ 동기화 실패 — 잠시 후 다시 시도해요');
      }
      if (pendingSave) { pendingSave = false; schedule(60); }
      return r;
    });
  }
  function handleBadToken() {
    const had = !!auth;
    writeAuth(null);
    if (had) { try { toast('👤 로그인이 만료됐어요. 다시 로그인해 주세요.', 'bad', 2200); } catch (e) {} }
    setSync('idle', '게스트로 플레이 중 — 로그인하면 클라우드에 저장돼요');
    try { if (S.modal === 'profile') { $('profile-modal').classList.add('hidden'); endOverlay(); } } catch (e) {}
  }

  /* ---------------- 오버레이(모달) 겹침 관리 ---------------- */
  function beginOverlay(name) {
    if (!S.modal || OVERLAYS.indexOf(S.modal) < 0) baseModal = S.modal || null;
    S.modal = name;
  }
  function endOverlay() {
    const b = baseModal;
    baseModal = null;
    S.modal = b || null;
  }
  function hideOverlays() {
    ['auth-modal', 'profile-modal', 'rank-modal'].forEach(function (id) { const el = $(id); if (el) el.classList.add('hidden'); });
    authFromRank = false;
    baseModal = null;
  }

  /* ---------------- 👤 로그인 / 회원가입 모달 ---------------- */
  function setAuthMsg(text, ok) {
    const el = $('auth-msg');
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('ok', !!ok);
  }
  function setAuthTab(tab) {
    authMode = tab === 'register' ? 'register' : 'login';
    const tl = $('auth-tab-login'), tr = $('auth-tab-register');
    if (tl) tl.classList.toggle('on', authMode === 'login');
    if (tr) tr.classList.toggle('on', authMode === 'register');
    const row = $('auth-display-row');
    if (row) row.classList.toggle('hidden', authMode !== 'register');
    const btn = $('auth-submit');
    if (btn) btn.textContent = authMode === 'register' ? '회원가입하고 시작!' : '로그인';
    const pw = $('auth-password');
    if (pw) pw.setAttribute('autocomplete', authMode === 'register' ? 'new-password' : 'current-password');
    // #15531: 회원가입 모달 하단 안내 — 게스트 기록이 그대로 이어진다는 문구!
    const foot = $('auth-foot');
    if (foot) foot.textContent = authMode === 'register'
      ? (startGate ? '🔐 회원가입하고 바로 출근! 게스트로 하던 기록(돈·일차·직원·좌석·업그레이드)도 그대로 이어져요!' : '✨ 게스트로 하던 기록(돈·일차·직원·좌석·업그레이드)이 그대로 이어져요!')
      : (startGate ? '🔐 로그인하고 바로 출근! 아직 계정이 없으면 [회원가입] 탭에서 10초면 돼요.' : '로그인 기록은 이 기기에 남아요 · 다음에 올 때 자동 로그인!');
    setAuthMsg('');
  }
  function openAuth(tab, fromRank) {
    const m = $('auth-modal');
    if (!m) return;
    try { Sound.unlock(); Sound.ui(); } catch (e) {}
    beginOverlay('auth');
    authFromRank = !!fromRank;
    const rm = $('rank-modal'); if (rm) rm.classList.add('hidden');
    const pm = $('profile-modal'); if (pm) pm.classList.add('hidden');
    try { $('auth-username').value = ''; $('auth-password').value = ''; $('auth-display').value = ''; } catch (e) {}
    setAuthTab(tab || 'login');
    authBusy = false;
    const btn = $('auth-submit'); if (btn) btn.disabled = false;
    m.classList.remove('hidden');
    try { setTimeout(function () { const u = $('auth-username'); if (u) u.focus(); }, 80); } catch (e) {}
  }
  function closeAuth() {
    const m = $('auth-modal'); if (m) m.classList.add('hidden');
    startGate = false; startCb = null; clearOfflineBypass();   // v6.0.6: 출근 게이트 취소
    if (S.modal !== 'auth') { authFromRank = false; return; }
    if (authFromRank) { authFromRank = false; openRank(rank.sort); }
    else endOverlay();
    try { Sound.ui(); } catch (e) {}
  }
  /* v6.0.8: 🔓 로그인은 선택 — 게스트 출근 경고 모달에서 [로그인하고 저장하기]를 누르면 이 함수로 로그인/회원가입 모달을 띄우고,
     로그인·회원가입을 완료하면 cb()로 이어서 자동 출근한다. (로그인 없이도 [⚠️ 경고 알고 그대로 시작]으로 바로 출근 가능!) */
  function openAuthForStart(cb) {
    startCb = (typeof cb === 'function') ? cb : null;
    startGate = true;
    offlineBypassUsed = false;
    clearOfflineBypass();
    openAuth('login');
    setAuthMsg('🔐 로그인하면 기록이 안전하게 저장돼요! 로그인을 마치면 바로 출근해요. (회원가입하면 게스트 기록 그대로 이어짐)');
    try { if (typeof navigator !== 'undefined' && navigator.onLine === false) showOfflineBypass(); } catch (e) {}
  }
  function clearOfflineBypass() { const by = $('auth-offline-bypass'); if (by) by.classList.add('hidden'); }
  function showOfflineBypass() {
    if (!startGate) return;
    const by = $('auth-offline-bypass'); if (by) by.classList.remove('hidden');
    setAuthMsg('📴 서버에 연결할 수 없어요. 잠시 후 다시 시도하거나, 아래 작은 버튼으로 오프라인 임시 출근을 할 수 있어요.', false);
  }
  function submitAuth() {
    if (authBusy) return;
    const mode = authMode;
    const username = String(($('auth-username') || {}).value || '').trim().toLowerCase();
    const display = String(($('auth-display') || {}).value || '').trim().replace(/\s+/g, ' ');
    const password = String(($('auth-password') || {}).value || '');
    if (!/^[a-z0-9_]{3,20}$/.test(username)) { setAuthMsg('아이디는 영문 소문자·숫자·밑줄(_) 3~20자로 만들어 주세요.'); return; }
    if (mode === 'register') {
      if (display.length < 2 || display.length > 16) { setAuthMsg('닉네임은 2~16자로 입력해 주세요.'); return; }
      if (password.length < 4) { setAuthMsg('비밀번호는 4자 이상이어야 해요.'); return; }
    } else if (!password) { setAuthMsg('비밀번호를 입력해 주세요.'); return; }
    authBusy = true;
    const btn = $('auth-submit'); if (btn) btn.disabled = true;
    setAuthMsg(mode === 'register' ? '가입하는 중…' : '로그인하는 중…', true);
    const path = mode === 'register' ? '/register' : '/login';
    const body = mode === 'register' ? { username: username, password: password, display_name: display } : { username: username, password: password };
    api(path, { method: 'POST', body: body, auth: false }).then(function (r) {
      authBusy = false;
      if (btn) btn.disabled = false;
      if (r.net) {
        if (startGate) showOfflineBypass();
        else setAuthMsg('📴 서버에 연결하지 못했어요. 인터넷을 확인하고 다시 시도해 주세요.');
        return;
      }
      if (r.ok && r.data.token && r.data.user) {
        const u = r.data.user;
        const wasRegister = (mode === 'register');
        const wasStart = startGate, startFn = startCb;
        startGate = false; startCb = null; clearOfflineBypass();
        // v6.0.6: 🔐 로그인 유지 — 토큰을 localStorage['pcbang_auth']에 영구 저장 (로그아웃 버튼을 누를 때만 삭제!)
        writeAuth({ token: r.data.token, username: u.username, display_name: u.display_name });
        // #15531: 회원가입 성공 직후 — 게스트로 쌓은 로컬 진행도(wallet·버틴 일수·부유도·일차·직원·좌석·PC업그레이드·소모품·모드)를
        //  하나도 초기화하지 않고 100% 그대로 이어받는다! (applyCloud 는 MAX·합집합 병합만 하므로 새 계정의 0/빈 기본값이 로컬을 덮지 않음)
        applyCloud(r.data.progress);
        rank.loadedAt = 0;
        try { Sound.fanfare(); } catch (e) {}
        if (wasRegister) {
          try { toast('회원가입 완료! 게스트 기록이 그대로 연동됐어요!', 'gold', 2600); } catch (e) {}
        } else {
          try { toast('👤 로그인! ' + u.display_name + '님 · ☁️ 클라우드 자동 저장 시작', 'gold', 2400); } catch (e) {}
        }
        const am = $('auth-modal'); if (am) am.classList.add('hidden');
        // 즉시 클라우드 /save 업로드 (게스트 진행도 전부 포함 — localProgress())
        try { pendingSave = false; if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; } } catch (e) {}
        pushSave();
        if (authFromRank) { authFromRank = false; openRank(rank.sort); }
        else endOverlay();
        // v6.0.6: 출근하려고 열린 모달이었다면 → 로그인 완료 즉시 자동 출근!
        if (wasStart && startFn) { try { startFn(); } catch (e) {} }
        return;
      }
      if (startGate && (r.status === 404 || r.status >= 500)) { showOfflineBypass(); return; }
      const msg = (r.status === 404) ? '서버가 아직 준비 중이에요. 잠시 후 다시 시도해 주세요.'
        : ((r.data && r.data.message) ? r.data.message : '로그인하지 못했어요. 잠시 후 다시 시도해 주세요.');
      setAuthMsg('⚠️ ' + msg);
      try { Sound.buzz(); } catch (e) {}
    });
  }

  /* ---------------- 👤 내 프로필 · 동기화 · 로그아웃 ---------------- */
  function renderProfileSync() {
    const el = $('prof-sync');
    if (!el) return;
    el.classList.remove('ok', 'err');
    if (!auth) {
      el.textContent = '게스트로 플레이 중 — 로그인하면 클라우드에 저장돼요';
      return;
    }
    if (lastSync.state === 'syncing') el.textContent = '☁️ 클라우드 동기화 중…';
    else if (lastSync.state === 'ok') { el.textContent = lastSync.msg || '☁️ 클라우드 동기화 완료'; el.classList.add('ok'); }
    else if (lastSync.state === 'err') { el.textContent = lastSync.msg || '📴 오프라인이에요 — 기록은 이 기기에 저장돼요'; el.classList.add('err'); }
    else el.textContent = '☁️ 로그인됨 — 기록이 바뀔 때마다 자동 저장돼요';
  }
  function renderProfile() {
    if (!auth) return;
    const d = $('prof-display'), u = $('prof-username');
    if (d) d.textContent = auth.display_name;
    if (u) u.textContent = '@' + auth.username;
    const lp = localProgress();
    const n = $('prof-nights'), mo = $('prof-money'), wa = $('prof-wallet');
    if (n) n.textContent = lp.best_nights + '일';
    if (mo) mo.textContent = fmtWon(lp.best_money);
    if (wa) wa.textContent = fmtWon(lp.wallet);
    renderProfileSync();
  }
  function openProfile() {
    const m = $('profile-modal');
    if (!m || !auth) return;
    try { Sound.unlock(); Sound.ui(); } catch (e) {}
    beginOverlay('profile');
    const am = $('auth-modal'); if (am) am.classList.add('hidden');
    const rm = $('rank-modal'); if (rm) rm.classList.add('hidden');
    renderProfile();
    m.classList.remove('hidden');
    api('/me', { method: 'GET' }).then(function (r) {
      if (S.modal !== 'profile') return;
      if (r.net) { setSync('err', '📴 오프라인이에요 — 이 기기의 기록만 보여요'); return; }
      if (r.status === 401) { handleBadToken(); return; }
      if (r.ok && r.data.user) {
        auth.username = r.data.user.username;
        auth.display_name = r.data.user.display_name;
        writeAuth(auth);
        applyCloud(r.data.progress);
        renderProfile();
        setSync('ok', '☁️ 클라우드와 연결됨 · ' + fmtWhen((r.data.progress || {}).updated_at || Math.floor(Date.now() / 1000)));
      }
    });
  }
  function closeProfile() {
    const m = $('profile-modal'); if (m) m.classList.add('hidden');
    if (S.modal === 'profile') endOverlay();
  }
  function logout() {
    try { Sound.ui(); } catch (e) {}
    offlineBypassUsed = false; startGate = false; startCb = null; clearOfflineBypass();   // v6.0.8: 로그아웃하면 다시 게스트 — 홈에 삭제 경고 배너가 다시 보이고, 다음 출근 때 세션당 1회 경고 모달!
    const tok = auth && auth.token;
    if (tok) {
      const old = auth;
      // 서버 세션 삭제 요청(실패해도 로컬 로그아웃은 진행)
      auth = old;
      api('/logout', { method: 'POST', body: {} }).then(function () {});
    }
    writeAuth(null);
    rank.loadedAt = 0;
    lastSync = { state: 'idle', at: Date.now(), msg: '' };
    try { toast('👋 로그아웃했어요 · 게임 기록은 이 기기에 그대로 남아요', '', 2200); } catch (e) {}
    try { if (S.mode === 'title') refreshTitleStats(); } catch (e) {}
    closeProfile();
    updateAuthChip();
  }

  /* ---------------- 🏆 🌙 버틴 일수 · 💰 부유도 랭킹 ---------------- */
  function renderRankTabs() {
    const tn = $('rank-tab-nights'), tm = $('rank-tab-money');
    if (tn) tn.classList.toggle('on', rank.sort === 'nights');
    if (tm) tm.classList.toggle('on', rank.sort === 'money');
    const lg = $('rank-legend');
    if (lg) lg.textContent = rank.sort === 'money'
      ? '💰 부유도 = 누적 벌어들인 돈 (많을수록 위!) · 동점이면 🌙 버틴 일수 순'
      : '🌙 버틴 일수 = 최고 일차 (높을수록 위!) · 동점이면 💰 부유도 순';
  }
  function bindRankLoginBtn() {
    const b = $('rank-login-btn');
    if (b) bindTapButton(b, function () { openAuth('login', true); });
  }
  function renderRank() {
    renderRankTabs();
    const st = $('rank-status');
    if (st) {
      if (rank.loading) st.textContent = '불러오는 중…';
      else if (rank.error === 'offline') st.textContent = '📴 오프라인이에요';
      else if (rank.error === 'soon') st.textContent = '⚙️ 서버 준비 중';
      else if (rank.error) st.textContent = '⚠️ 불러오지 못했어요';
      else st.textContent = rank.total + '명 참여 중';
    }
    const meEl = $('rank-me');
    if (meEl) {
      if (!auth) {
        meEl.innerHTML = '<button id="rank-login-btn" class="rank-login-btn" type="button">👤 로그인하면 내 기록도 올라가요!</button>';
        bindRankLoginBtn();
      } else if (rank.loading && !rank.rows.length) {
        meEl.innerHTML = '<div class="rank-me-box"><b>내 순위 확인 중… (' + escHtml(auth.display_name) + ')</b><span>…</span></div>';
      } else if (rank.error) {
        meEl.innerHTML = '<div class="rank-me-box"><b>내 기록 · ' + escHtml(auth.display_name) + '</b><span>🌙 ' + localProgress().best_nights + '일 · 💰 ' + fmtWon(localProgress().best_money) + '</span></div>';
      } else {
        const mine = rank.rows.find(function (r) { return r.username === auth.username; });
        if (mine) {
          meEl.innerHTML = '<div class="rank-me-box"><b>🟢 내 순위 · ' + mine.rank + '위 / ' + rank.total + '명 (' + escHtml(mine.display_name) + ')</b><span>🌙 ' + mine.best_nights + '일 · 💰 ' + fmtWon(mine.best_money) + '</span></div>';
        } else {
          const lp = localProgress();
          meEl.innerHTML = '<div class="rank-me-box"><b>아직 랭킹에 없어요 · ' + escHtml(auth.display_name) + '</b><span>🌙 ' + lp.best_nights + '일 · 💰 ' + fmtWon(lp.best_money) + '</span></div>';
        }
      }
    }
    const listEl = $('rank-list');
    if (!listEl) return;
    if (rank.loading && !rank.rows.length) { listEl.innerHTML = '<div class="rank-empty">🏆 랭킹 불러오는 중…</div>'; return; }
    if (rank.error) {
      const head = rank.error === 'offline' ? '📴 랭킹을 불러오지 못했어요' : (rank.error === 'soon' ? '⚙️ 랭킹 서버가 아직 준비 중이에요' : '⚠️ 랭킹을 불러오지 못했어요');
      const sub = rank.error === 'soon' ? '잠시 후 🔄 새로고침을 눌러 주세요.<br />게임과 로컬 기록은 그대로 즐길 수 있어요!' : '인터넷 연결을 확인하고 🔄 새로고침을 눌러 주세요.<br />로컬 기록은 그대로 안전해요!';
      listEl.innerHTML = '<div class="rank-empty">' + head + '<span>' + sub + '</span></div>';
      return;
    }
    if (!rank.rows.length) {
      listEl.innerHTML = '<div class="rank-empty">🏆 아직 달인이 없어요!<span>첫 번째 🌙 버틴 일수 · 💰 부유도 랭커가 되어 보세요!</span></div>';
      return;
    }
    let html = '';
    rank.rows.forEach(function (r) {
      const mine = auth && r.username === auth.username;
      const cls = 'rank-row' + (mine ? ' me' : '') + (r.rank <= 3 ? ' top' + r.rank : '');
      const no = r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : (r.rank + '위');
      const primary = rank.sort === 'money' ? ('💰 ' + fmtWon(r.best_money)) : ('🌙 ' + r.best_nights + '일');
      const secondary = rank.sort === 'money' ? ('🌙 ' + r.best_nights + '일') : ('💰 ' + fmtWon(r.best_money));
      html += '<div class="' + cls + '" data-user="' + escHtml(r.username) + '"' + (mine ? ' data-me="1"' : '') + '>' +
        '<div class="rank-no">' + no + '</div>' +
        '<div class="rank-who"><b>' + escHtml(r.display_name) + '</b><small>@' + escHtml(r.username) + (mine ? ' · 나' : '') + '</small></div>' +
        '<div class="rank-nums"><b>' + primary + '</b><span>' + secondary + '</span></div>' +
        '</div>';
    });
    listEl.innerHTML = html;
  }
  function loadRank(force) {
    if (!force && rank.loadedAt && Date.now() - rank.loadedAt < 15000 && !rank.error) { renderRank(); return; }
    rank.loading = true;
    rank.error = '';
    renderRank();
    api('/leaderboard?sort=' + encodeURIComponent(rank.sort) + '&limit=1000', { method: 'GET', auth: false }).then(function (r) {
      rank.loading = false;
      if (r.ok && r.data) {
        rank.rows = Array.isArray(r.data.rows) ? r.data.rows : [];
        rank.total = Number(r.data.total);
        if (!isFinite(rank.total)) rank.total = rank.rows.length;
        rank.loadedAt = Date.now();
        rank.error = '';
      } else {
        rank.rows = [];
        rank.error = r.net ? 'offline' : (r.status === 404 ? 'soon' : 'error');
      }
      renderRank();
    });
  }
  function openRank(sort) {
    const m = $('rank-modal');
    if (!m) return;
    try { Sound.unlock(); Sound.ui(); } catch (e) {}
    beginOverlay('rank');
    const am = $('auth-modal'); if (am) am.classList.add('hidden');
    const pm = $('profile-modal'); if (pm) pm.classList.add('hidden');
    rank.sort = sort === 'money' ? 'money' : 'nights';
    renderRankTabs();
    m.classList.remove('hidden');
    renderRank();
    loadRank(false);
  }
  function closeRank() {
    const m = $('rank-modal'); if (m) m.classList.add('hidden');
    if (S.modal === 'rank') endOverlay();
    try { Sound.ui(); } catch (e) {}
  }
  function setRankSort(sort) {
    sort = sort === 'money' ? 'money' : 'nights';
    if (rank.sort === sort && rank.loadedAt && !rank.error) { renderRank(); return; }
    rank.sort = sort;
    renderRankTabs();
    loadRank(true);
  }

  /* ---------------- 부팅: 저장된 로그인 복원 + 자동 병합·동기화 ---------------- */
  function boot() {
    if (inited) return;
    inited = true;
    auth = readAuth();
    updateAuthChip();
    PCBANG_SYNC = { ready: function () { return inited; }, schedule: schedule };
    if (auth && auth.token) {
      api('/me', { method: 'GET' }).then(function (r) {
        if (r.net) { setSync('err', '📴 오프라인이에요 — 로그인 유지 중 (기기에 저장)'); return; }
        if (r.status === 401) { handleBadToken(); return; }
        if (r.ok && r.data.user) {
          auth.username = r.data.user.username;
          auth.display_name = r.data.user.display_name;
          writeAuth(auth);
          applyCloud(r.data.progress);
          pushSave();
        }
      });
    } else {
      setSync('idle', '게스트로 플레이 중 — 로그인하면 클라우드에 저장돼요');
    }
    try {
      window.addEventListener('online', function () { if (auth) { schedule(150); } });
      window.addEventListener('offline', function () {
        if (auth) setSync('err', '📴 오프라인이에요 — 기록은 이 기기에 저장돼요');
        try { if (startGate && S.modal === 'auth') showOfflineBypass(); } catch (e) {}
      });
    } catch (e) {}
  }

  /* ---------------- 버튼 바인딩 ---------------- */
  function bind() {
    bindTapButton($('btn-auth-chip'), function () {
      try { Sound.unlock(); } catch (e) {}
      if (S.modal && OVERLAYS.indexOf(S.modal) < 0) return;
      if (auth) openProfile(); else openAuth('login');
    });
    // v6.0.8: ⚠️ 비로그인 삭제 위험 경고 배너 — [🔐 로그인 · 회원가입으로 저장하기] → 기존 로그인/회원가입 모달 열기
    bindTapButton($('guest-warn-login'), function () {
      try { Sound.unlock(); } catch (e) {}
      if (S.modal && OVERLAYS.indexOf(S.modal) < 0) return;
      openAuth('login');
    });
    bindTapButton($('btn-home-rank'), function () {
      try { Sound.unlock(); } catch (e) {}
      if (S.mode !== 'title' || S.modal) return;
      openRank('nights');
    });
    bindTapButton($('btn-rank'), function () {
      try { Sound.unlock(); } catch (e) {}
      if (S.mode !== 'playing' || S.modal) return;
      openRank('nights');
    });
    bindTapButton($('btn-settle-rank'), function () {
      try { Sound.unlock(); } catch (e) {}
      if (S.modal && OVERLAYS.indexOf(S.modal) < 0 && S.modal !== 'settle') return;
      openRank('nights');
    });
    bindTapButton($('auth-close'), function () { closeAuth(); });
    bindTapButton($('auth-tab-login'), function () { try { Sound.ui(); } catch (e) {} setAuthTab('login'); });
    bindTapButton($('auth-tab-register'), function () { try { Sound.ui(); } catch (e) {} setAuthTab('register'); });
    bindTapButton($('auth-submit'), function () { submitAuth(); });
    // v6.0.6: 📴 서버 장애/오프라인일 때만 보이는 아주 작은 임시 오프라인 출근 버튼
    bindTapButton($('auth-offline-bypass'), function () {
      try { Sound.ui(); } catch (e) {}
      if (!startGate) return;
      const cb = startCb; startCb = null; startGate = false;
      offlineBypassUsed = true;
      clearOfflineBypass();
      const am = $('auth-modal'); if (am) am.classList.add('hidden');
      endOverlay();
      try { toast('📴 오프라인 임시 출근 — 기록은 이 기기에 저장돼요', '', 2200); } catch (e) {}
      if (cb) { try { cb(); } catch (e) {} }
    });
    ['auth-username', 'auth-display', 'auth-password'].forEach(function (id) {
      const el = $(id);
      if (!el) return;
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { try { e.preventDefault(); } catch (err) {} submitAuth(); }
      });
    });
    bindTapButton($('prof-close'), function () { try { Sound.ui(); } catch (e) {} closeProfile(); });
    bindTapButton($('prof-sync-btn'), function () {
      try { Sound.ui(); } catch (e) {}
      if (!auth) return;
      pushSave().then(function (r) {
        if (!r) return;
        try {
          if (r.ok) toast('☁️ 클라우드 동기화 완료!', 'good', 1600);
          else if (r.net) toast('📴 오프라인이에요 — 이 기기에 저장돼요', '', 1800);
        } catch (e) {}
      });
    });
    bindTapButton($('prof-rank-btn'), function () { openRank(rank.sort); });
    bindTapButton($('prof-logout-btn'), function () { logout(); });
    bindTapButton($('rank-close'), function () { closeRank(); });
    bindTapButton($('rank-tab-nights'), function () { try { Sound.ui(); } catch (e) {} setRankSort('nights'); });
    bindTapButton($('rank-tab-money'), function () { try { Sound.ui(); } catch (e) {} setRankSort('money'); });
    bindTapButton($('rank-refresh'), function () {
      try { Sound.ui(); } catch (e) {}
      rank.loadedAt = 0;
      loadRank(true);
    });
  }

  return {
    boot: boot, bind: bind,
    api: api,
    localProgress: localProgress, applyCloud: applyCloud,
    schedule: schedule, pushSave: pushSave,
    openAuth: openAuth, closeAuth: closeAuth, submitAuth: submitAuth, setAuthTab: setAuthTab,
    openProfile: openProfile, closeProfile: closeProfile, logout: logout,
    openRank: openRank, closeRank: closeRank, loadRank: loadRank, setRankSort: setRankSort, hideOverlays: hideOverlays,
    auth: function () { return auth ? { token: auth.token, username: auth.username, display_name: auth.display_name } : null; },
    // v6.0.8: 🔓 로그인은 선택(게스트 환영!) · 📴 로그인 실패 시 오프라인 임시 출근 · 🔐 자동 로그인 상태
    isLoggedIn: function () { return !!(auth && auth.token); },
    offlineAllowed: function () { return !!offlineBypassUsed; },
    openAuthForStart: openAuthForStart,
    state: function () {
      return {
        inited: inited, auth: auth ? { username: auth.username, display_name: auth.display_name } : null,
        sync: { state: lastSync.state, msg: lastSync.msg, at: lastSync.at },
        rank: { sort: rank.sort, total: rank.total, count: rank.rows.length, loading: rank.loading, error: rank.error, loadedAt: rank.loadedAt },
        baseModal: baseModal, S_modal: S.modal,
        startGate: startGate, hasStartCb: !!startCb, offlineBypass: offlineBypassUsed
      };
    }
  };
})();

// v5.6 부팅: 로그인 복원(비동기 · 실패해도 게임 흐름 무영향) + 버튼 연결
PCBANG.boot();
PCBANG.bind();

/* v6.0.6: 🕹️ 홈 '게임 허브' 버튼 — 웹(GitHub Pages·standalone)은 웹 허브, 피클 미니앱 안에서는 허브 미니앱으로! */
function initHubLinks() {
  const web = $('btn-home-hub'), pk = $('btn-home-hub-pk');
  if (!web || !pk) return;
  let inPickle = false;
  try {
    const proto = String((window.location && window.location.protocol) || '');
    const host = String((window.location && window.location.hostname) || '');
    const webEnv = (proto === 'file:' || proto === 'blob:' || proto === 'content:') || /(^|\.)github\.io$/i.test(host) || host === 'localhost' || host === '127.0.0.1';
    inPickle = !webEnv;
  } catch (e) { inPickle = false; }
  web.classList.toggle('hidden', inPickle);
  pk.classList.toggle('hidden', !inPickle);
  window.__pcbangHubEnv = inPickle ? 'pickle' : 'web';
}
try { initHubLinks(); } catch (e) {}

// 디버그/테스트용 핸들 (읽기·시나리오 검증용)
window.__pcbang = {
  S, W, alba, L, Sound, dayConfig, makeGuestData, randomAddress, ADDR_POOL, cam, camera, fitCamera, computeCamDists, setViewMode, updateCameraFollow, updateCamera,
  startRun, endShift, seatTap, stationTap, trayTap, guestTap, calmTap, decideID, handleTap, findPath, walkable,
  Cook, openCookModal, closeCookModal, abortCook, cookAct, startPour, stopPour, tapPour, evalBoilOff, beginHold, endHold, evalTiming, updateCook,
  drawPortrait, drawHeadFront, MAEUL, MENU, MENU_BY_ID, TIME_SCALE, gameMinutesAt, fmtClockMin,
  triggerTenPM, assignSeatCheck, decideSeatID, failSeatCheck, showCurfewBanner, spawnRipple, tapFloorPoint, doorTap, kioskTap, counterTap, albaPlan, albaCancel,
  spawnGuest, openIDModal, closeIDModal, trySeatPassedGuests, startOrder, goTitle, trySpawnAngry, finishCook, startLeaving, updateSeats,
  rendererOK: function () { return !!renderer && !renderBroken && !R2D.active; },
  is2D: function () { return R2D.active; },
  loseGL: function () { try { const gl = renderer && renderer.getContext ? renderer.getContext() : null; const ext = gl && gl.getExtension('WEBGL_lose_context'); if (ext) { ext.loseContext(); return true; } } catch (e) {} return false; },
  blankGL: function () { try { if (renderer) { renderer.render = function () {}; glProbe.done = false; glProbe.blank = 0; glProbe.lastS = -99; return true; } } catch (e) {} return false; },
  proj3: proj3, view: _view, R2D: R2D,
  // ---- v5 ----
  joy: joy, joyEnabled: function () { return joyEnabled; }, setJoyEnabled: setJoyEnabled, toggleJoySetting: toggleJoySetting, applyJoyUi: applyJoyUi, COOK_STAND_X: COOK_STAND_X, SHOP: SHOP, SHOP_BY_ID: SHOP_BY_ID, COMPLAINTS: COMPLAINTS, Wallet: Wallet, loadHired: loadHired,
  posQueue: posQueue, openPosDrawer: openPosDrawer, closePosDrawer: closePosDrawer, posCook: posCook, posResolve: posResolve,
  openShop: openShop, closeShop: closeShop, buyStaff: buyStaff, renderShop: renderShop,
  issueComplaint: issueComplaint, resolveComplaint: resolveComplaint, complaintTap: complaintTap, updateComplaints: updateComplaints, updateStaff: updateStaff,
  // ---- v5.2 ----
  openRepairModal: openRepairModal, repClose: repClose, Rep: Rep, updateRepair: updateRepair, repSuccess: repSuccess,
  computeContextAction: computeContextAction, seatCandidate: seatCandidate, doStartCook: doStartCook, nearStove: nearStove, nearMonitor: nearMonitor, nearTray: nearTray,
  contextAction: function () { return ctxAction ? { kind: ctxAction.kind, ico: ctxAction.ico, lbl: ctxAction.lbl, sub: ctxAction.sub } : null; },
  seatPosOf: seatPosOf, AISLES: AISLES, attachTray: attachTray, syncTray: syncTray, spawnStaffEntity: spawnStaffEntity,
  // ---- v5.3: 단일 충돌 물리 엔진 + 2D 깊이 정렬 ----
  COLLIDERS: COLLIDERS, PLAYER_R: PLAYER_R, NPC_R: NPC_R, DESK_FP: DESK_FP, CHAIR_FP: CHAIR_FP,
  pointBlocked: pointBlocked, circleFree: circleFree, resolveCircle: resolveCircle, moveCircle: moveCircle, navWalkable: navWalkable, manualMoveAlba: manualMoveAlba,
  joystickState: function () { return { active: joy.active, x: joy.x, y: joy.y }; },
  posTick: posTick, updatePosUi: updatePosUi,
  bench2d: function (n) {
    if (!R2D.active) return 0;
    const c0 = performance.now();
    const nn = n || 30;
    for (let i = 0; i < nn; i++) draw2DFrame();
    return (performance.now() - c0) / nn;
  },
  // ---- v5.5: 좌석 확장 해금 + 신규 진상 빌런 5종 ----
  Unlock: Unlock, SEAT_GROUPS: SEAT_GROUPS, seatGroupOf: seatGroupOf, buySeatGroup: buySeatGroup, applyAllSeatLocks: applyAllSeatLocks, applySeatLockVisuals: applySeatLockVisuals, shopTabSet: shopTabSet,
  VILLAIN_DEFS: VILLAIN_DEFS, VILLAIN_ORDER: VILLAIN_ORDER, ADULT_VILLAINS: ADULT_VILLAINS, nextVillainKind: nextVillainKind, pickVillainKind: pickVillainKind, spawnVillain: debugSpawnVillain, newVillainCandidates: newVillainCandidates,
  SNEAK_KID_RATE: SNEAK_KID_RATE, SNEAK_KID_BONUS: SNEAK_KID_BONUS, SNEAK_KID_DEF: SNEAK_KID_DEF, SNEAK_KID_QUOTES: SNEAK_KID_QUOTES, villainDefOf: villainDefOf, trySpawnAngry: trySpawnAngry,
  swapCustomerChar: swapCustomerChar, hideVillainProps: hideVillainProps, setCharFace: setCharFace, poseSeated: poseSeated,
  openVillainModal: openVillainModal, closeVillainModal: closeVillainModal, Vil: Vil, vilSuccess: vilSuccess, villainSuccess: villainSuccess, villainFail: villainFail, updateVillainMini: updateVillainMini, KID_WAYPOINTS: KID_WAYPOINTS,
  diag: function () {
    return {
      mode: R2D.active ? '2d' : 'webgl',
      reason: glReason,
      three: THREE_IS_SHIM ? 'shim' : 'real',
      glOK: glOK, renderer: !!renderer, renderBroken: renderBroken, ctxLost: ctxLostFlag,
      detail: glFailDetail.slice(0, 240),
      particles3d: PARTICLES_3D_OK,
      probe: (glProbe.done ? 'done' : 'pending') + '/blank' + glProbe.blank,
      badge: (function () { try { const el = document.getElementById('diag-badge'); return el ? el.textContent : ''; } catch (e) { return ''; } })(),
      canvas2d: R2D.cv ? (R2D.cv.width + 'x' + R2D.cv.height) : '',
      errors: bootErrors.slice(0, 12)
    };
  },
  glOK: function () { return glOK; },
  hasShadow: function () { return !!(renderer && renderer.shadowMap && renderer.shadowMap.enabled); },
  shadowInfo: function () {
    let casters = 0;
    try { scene.traverse(function (o) { if (o.isMesh && o.castShadow) casters++; }); } catch (e) {}
    return { enabled: !!(renderer && renderer.shadowMap && renderer.shadowMap.enabled), mapSize: dirLight && dirLight.shadow && dirLight.shadow.mapSize ? dirLight.shadow.mapSize.width : 0, mapBuilt: !!(dirLight && dirLight.shadow && dirLight.shadow.map), casters: casters, type: renderer && renderer.shadowMap ? renderer.shadowMap.type : 0 };
  },
  particleStats: function () {
    const out = {};
    const pools = { puff: PuffPool, bubble: BubblePool, spark: SparkPool, bit: BitPool };
    Object.keys(pools).forEach(function (k) {
      const p = pools[k]; let n = 0;
      if (p) p.list.forEach(function (q) { if (q.life > 0) n++; });
      out[k] = n;
    });
    return out;
  },
  hasParticles: function () { return !!(PuffPool && BitPool); },
  errors: function () { return bootErrors.slice(); },
  safeStart: safeStart,
  // ---- v5.6: 👤 로그인 · ☁️ 클라우드 저장 · 🏆 🌙 버틴 일수/💰 부유도 랭킹 ----
  PCBANG: PCBANG, PCBANG_API: PCBANG_API, store: store, K: K,
  // ---- v5.6: 🎮 게임 모드 3종 + 4단계 타임존 ----
  GAME_MODES: GAME_MODES, GAME_MODE_IDS: GAME_MODE_IDS, ZONES: ZONES, ZONE_SPANS: ZONE_SPANS, ZONE_MOODS: ZONE_MOODS,
  selectedModeId: selectedModeId, setSelectedMode: setSelectedMode, ModeUI: ModeUI, zoneAt: zoneAt, zoneNow: zoneNow,
  villainWeightMap: villainWeightMap, pickMenuForOrder: pickMenuForOrder, pickComplaintDef: pickComplaintDef,
  applyZone: applyZone, applyZoneMood: applyZoneMood, resetZoneMood: resetZoneMood, zoneGap: zoneGap, nextVillainKind: nextVillainKind, pickVillainKind: pickVillainKind,
  // ---- v6.0: 최저임금 · 신메뉴 · 상점 아이템 · 먼지 · 흡연실 ----
  MIN_WAGE_2027: MIN_WAGE_2027, MIN_WAGE_NOTE: MIN_WAGE_NOTE, SHOP_ITEMS: SHOP_ITEMS, SHOP_ITEM_BY_ID: SHOP_ITEM_BY_ID, Items: Items, PcUpgrade: PcUpgrade, saveHired: saveHired,
  buyShopItem: buyShopItem, useBooster: useBooster, useChungshim: useChungshim, useSpray: useSpray, refreshUseBar: refreshUseBar,
  VILLAIN_FAMILY: VILLAIN_FAMILY, SMOKE_VILLAINS: SMOKE_VILLAINS, villainAvailable: villainAvailable, vilSetupNew: vilSetupNew,
  SmokeRoom: SmokeRoom, spawnSmokeVillain: spawnSmokeVillain, smokeVillainSuccess: smokeVillainSuccess, smokeVillainFail: smokeVillainFail, updateSmokeRoom: updateSmokeRoom, openSmokeVillainModal: openSmokeVillainModal, smokeTap: smokeTap, smokeRoomInside: smokeRoomInside,
  Dust: Dust, spawnDust: spawnDust, dustTap: dustTap, dustClean: dustClean, updateDust: updateDust,
  Snack: Snack, openSnackModal: openSnackModal, closeSnackModal: closeSnackModal, renderSnackPhase: renderSnackPhase, finishSnack: finishSnack, updateSnack: updateSnack,
  finishCookDish: finishCookDish,
  // ---- v6.0 (#15553): 🍽️ 쟁반 멀티 서빙 ----
  CARRY_MAX: CARRY_MAX, carryCount: carryCount, findCarriedForSeat: findCarriedForSeat, doPickup: doPickup, doDeliver: doDeliver, dropCarry: dropCarry, updateCarryHud: updateCarryHud,
  // ---- v6.0 (#15651): 워치독 · 잼민이 손님 룩 · 모드 선택 ----
  updateWatchdog: updateWatchdog, makeKidLookV6: makeKidLookV6, makeGuestData: makeGuestData, setSelectedMode: setSelectedMode, selectedModeId: selectedModeId,
  // ---- v6.0.4 (#16010/#16020): 한 손님당 상한(일반 1/1/0 · 빌런 2/2/1) + 빌런 정체성(가족 유형) 고정 ----
  SEAT_CAPS: SEAT_CAPS, isVillainGuest: isVillainGuest, seatCaps: seatCaps, seatCapInfo: seatCapInfo,
  seatOrderCount: seatOrderCount, seatComplaintCount: seatComplaintCount, seatVillainActCount: seatVillainActCount,
  seatOutstandingOrders: seatOutstandingOrders, seatQueuedComplaints: seatQueuedComplaints, seatOldestOutstandingOrder: seatOldestOutstandingOrder, seatHasOutstandingOrder: seatHasOutstandingOrder, canAddOrderForSeat: canAddOrderForSeat, canAddComplaintForSeat: canAddComplaintForSeat, canAddVillainActForSeat: canAddVillainActForSeat,
  spawnVillainAt: spawnVillainAt, seatCanDoVillainKind: seatCanDoVillainKind, customerFamilyOf: customerFamilyOf, ARCHETYPE_FAMILY_LABEL: ARCHETYPE_FAMILY_LABEL,
  spawnVillainWalkIn: spawnVillainWalkIn, pickVillainKindForFamilies: pickVillainKindForFamilies, pendingVillainWalkIns: pendingVillainWalkIns,
  applyCustomerIdentityScale: applyCustomerIdentityScale, applyArchetypeLook: applyArchetypeLook, clearSeatComplaints: clearSeatComplaints, startPendingVillain: startPendingVillain,
  // ---- v6.0.5: 🧑‍🍳 봇 직원(주방 조리 알바) 음식 조리 5초 ----
  BOT_COOK_TIME: BOT_COOK_TIME, updateCookStaff: updateCookStaff,
  // ---- v6.0.6: 🚪 정문 출구 경로 · despawn 안전장치 · 🕹️ 게임 허브 버튼 ----
  EXIT_OUT: EXIT_OUT, exitZoneNear: exitZoneNear, exitPathFrom: exitPathFrom, updateGuests: updateGuests, updateLeavers: updateLeavers, sendGuestAway: sendGuestAway, smokeMinorCaught: smokeMinorCaught, initHubLinks: initHubLinks,
  // ---- v6.0.8: 🔓 로그인은 선택(게스트 출근 경고 모달) · 🔐 자동 로그인 ----
  isLoggedInNow: isLoggedInNow, guestWarnSeen: guestWarnSeen, markGuestWarnSeen: markGuestWarnSeen, showGuestStartWarning: showGuestStartWarning, closeGuestStartModal: closeGuestStartModal
};

// 시작
try { fitCamera(); } catch (e) { bootErrors.push('fit:' + e.message); }
try { goTitle(); } catch (e) { bootErrors.push('title:' + e.message); showErr('초기화: ' + e.message); }
started = true;
lastT = performance.now();
try { requestAnimationFrame(frame); } catch (e) {}

})();
