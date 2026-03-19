/**
 * 게임 콘텐츠 주간 성과 데이터
 * YouTube Studio에서 복사하여 붙여넣기 가능한 구조
 * 
 * 📊 측정 지표: 구독자, 주간 총 조회수, 총 시청시간(시간)
 */

// ========================================
// 📊 주간 성과 데이터
// ========================================

const WEEKLY_DATA = {
  // 보고 기간
  reportPeriod: {
    start: '2026-03-07',
    end: '2026-03-13',
    week: '2026년 3월 2주차'
  },
  
  // 서든어택 (한국)
  'sudden-attack': {
    channelName: '서든어택 공식 채널',
    channelUrl: 'https://www.youtube.com/@SuddenAttack_Official',
    
    // 현재 주 데이터
    current: {
      subscribers: 199821,
      totalViews: 80788,
      watchHours: 983,
      videoCount: 3
    },
    
    // 지난 주 데이터 (증감률 계산용)
    previous: {
      subscribers: 199822,
      totalViews: 92047,
      watchHours: 928
    },
    
    // 역대 4주 성과 (차트용)
    history: [
      { week: '3주 전', views: 120417, watchHours: 1332, subscribers: 199822 },
      { week: '2주 전', views: 118262, watchHours: 1191, subscribers: 199822 },
      { week: '지난 주', views: 92047, watchHours: 928, subscribers: 199822 },
      { week: '이번 주', views: 80788, watchHours: 983, subscribers: 199821 }
    ],
    
    recentVideos: [
      {
        date: '2026-03-18',
        title: '겹쳐지지 않는 두 개의 시간, 2026 서든어택 시즌2: PERSONA',
        type: 'video',
        views: 1169,
        likes: 30,
        comments: 10,
        url: 'https://youtu.be/RrgN8PigVpo?si=pp5zTYP7lr-iv2Uu'
      },
      {
        date: '2026-02-26',
        title: '이주빈의 서든 피버',
        type: 'shorts',
        views: 2997,
        likes: 32,
        comments: 3,
        url: 'https://youtube.com/shorts/eLQPYGPz73k?si=YfsR2Nakeb1Pl8xD'
      },
      {
        date: '2026-02-26',
        title: '이주빈 캐릭터 감정표현 모음집',
        type: 'video',
        views: 4420,
        likes: 28,
        comments: 5,
        url: 'https://youtube.com/shorts/HUdm3zMGrdE?si=j9luY9xjfMlGuygk'
      }
    ]
  },
  
  // 서든어택 (글로벌)
  'sudden-attack-gl': {
    channelName: 'SUDDEN ATTACK ZERO POINT Official',
    channelUrl: 'https://www.youtube.com/@Sudden_Attack_Zero_Point',
    
    current: {
      subscribers: 3937,
      totalViews: 3554,
      watchHours: 45,
      videoCount: 1
    },
    
    previous: {
      subscribers: 3938,
      totalViews: 4483,
      watchHours: 64
    },
    
    history: [
      { week: '3주 전', views: 775, watchHours: 10, subscribers: 3869 },
      { week: '2주 전', views: 2820, watchHours: 42, subscribers: 3890 },
      { week: '지난 주', views: 4483, watchHours: 64, subscribers: 3938 },
      { week: '이번 주', views: 3554, watchHours: 45, subscribers: 3937 }
    ],
    
    recentVideos: [
      {
        date: '2026-03-06',
        title: 'FPS Boost, New Map, Weapons, ADS Fix & Bot Mode | Dev Note | Sudden Attack Zero Point',
        type: 'video',
        views: 4563,
        likes: 120,
        comments: 45,
        url: 'https://youtu.be/m_G7houUhFU?si=LSSVgyZ-Beh-IeEe'
      }
    ]
  },
  
  // CS온라인
  'cs-online': {
    channelName: 'CS온라인 공식 채널',
    channelUrl: 'https://www.youtube.com/@csonexonkorea',
    
    current: {
      subscribers: 6475,
      totalViews: 23122,
      watchHours: 241,
      videoCount: 5
    },
    
    previous: {
      subscribers: 6472,
      totalViews: 31794,
      watchHours: 314
    },
    
    history: [
      { week: '3주 전', views: 26919, watchHours: 346, subscribers: 6451 },
      { week: '2주 전', views: 27012, watchHours: 288, subscribers: 6461 },
      { week: '지난 주', views: 31794, watchHours: 314, subscribers: 6472 },
      { week: '이번 주', views: 23122, watchHours: 241, subscribers: 6475 }
    ],
    
    recentVideos: [
      {
        date: '2026-03-03',
        title: '신규 시즌 크로노스 업데이트 안내 l 카운터 스트라이크 온라인',
        type: 'video',
        views: 2661,
        likes: 51,
        comments: 32,
        url: 'https://youtu.be/uuk1lUQIPxc?si=RXeESgiP48K_vVVn'
      },
      {
        date: '2026-02-13',
        title: '설맞이 디렉터 라이브 | 카운터 스트라이크 온라인',
        type: 'video',
        views: 6093,
        likes: 95,
        comments: 19,
        url: 'https://www.youtube.com/live/WIfDsmjIjdQ?si=8X2fl5FiH1xsqdn0'
      },
      {
        date: '2026-02-03',
        title: '[패치노트] 신규 에픽 무기·맵·훈장 업데이트! | 카운터 스트라이크 온라인',
        type: 'video',
        views: 112742,
        likes: 59,
        comments: 50,
        url: 'https://youtu.be/-jseVELADBc?si=Pv7RG1tA2f7Gbs3A'
      }
    ]
  },
  
  // 낙원 (한국)
  'paradise-kr': {
    channelName: '낙원: 라스트 파라다이스 공식 (KR)',
    channelUrl: 'https://www.youtube.com/@Nakwon_Official',
    
    current: {
      subscribers: 2670,
      totalViews: 42736,
      watchHours: 656,
      videoCount: 4
    },
    
    previous: {
      subscribers: 2507,
      totalViews: 60531,
      watchHours: 1056
    },
    
    history: [
      { week: '3주 전', views: 3110, watchHours: 22, subscribers: 2308 },
      { week: '2주 전', views: 14288, watchHours: 100, subscribers: 2351 },
      { week: '지난 주', views: 60531, watchHours: 1056, subscribers: 2507 },
      { week: '이번 주', views: 42736, watchHours: 656, subscribers: 2670 }
    ],
    
    recentVideos: [
      {
        date: '2026-03-12',
        title: '클로즈 알파 테스트 파이널 트레일러 | 낙원: LAST PARADISE',
        type: 'video',
        views: 17267,
        likes: 456,
        comments: 189,
        url: 'https://youtu.be/OM8c9FWh38w?si=ETzC3wtQF4IDGIW4'
      },
      {
        date: '2026-03-07',
        title: '클로즈 알파 게임플레이 영상 | 낙원: LAST PARADISE',
        type: 'video',
        views: 19357,
        likes: 230,
        comments: 214,
        url: 'https://youtu.be/2Av7G0VhhOg?si=fikvAxeUadwn3r5F'
      },
      {
        date: '2026-03-06',
        title: '클로즈 알파 주요 변경점 소개 | 낙원: LAST PARADISE',
        type: 'video',
        views: 25699,
        likes: 300,
        comments: 163,
        url: 'https://youtu.be/_PIlK-QGoIg?si=OKQ9dkE05M43YIbQ'
      }
    ]
  },
  
  // 낙원 (글로벌)
  'paradise-gl': {
    channelName: 'NAKWON: Last Paradise Official (GL)',
    channelUrl: 'https://www.youtube.com/@Nakwon_Global',
    
    current: {
      subscribers: 2283,
      totalViews: 37795,
      watchHours: 656,
      videoCount: 3
    },
    
    previous: {
      subscribers: 2002,
      totalViews: 26749,
      watchHours: 426
    },
    
    history: [
      { week: '3주 전', views: 1409, watchHours: 21, subscribers: 1816 },
      { week: '2주 전', views: 6289, watchHours: 45, subscribers: 1850 },
      { week: '지난 주', views: 26749, watchHours: 426, subscribers: 2002 },
      { week: '이번 주', views: 37795, watchHours: 656, subscribers: 2283 }
    ],
    
    recentVideos: [
      {
        date: '2026-03-12',
        title: 'Closed Alpha Test Final Trailer l NAKWON: LAST PARADISE',
        type: 'video',
        views: 16451,
        likes: 423,
        comments: 167,
        url: 'https://youtu.be/FT8-KpV80RA?si=FXFR--Yqbbj-IBd3'
      },
      {
        date: '2026-03-07',
        title: 'Gameplay Reveal (Closed Alpha Test) | NAKWON: LAST PARADISE',
        type: 'video',
        views: 12995,
        likes: 299,
        comments: 124,
        url: 'https://youtu.be/T6j_Fszvkis?si=sYu5I9Rjm4Mkx0Er'
      },
      {
        date: '2026-03-07',
        title: 'Major Changes in the Closed Alpha Test | NAKWON: LAST PARADISE',
        type: 'video',
        views: 9998,
        likes: 274,
        comments: 78,
        url: 'https://youtu.be/dPeYLGlQZeo?si=tU7U5k_ygkRuCH2t'
      }
    ]
  },
  
  // THE FINALS
  'the-finals': {
    channelName: 'THE FINALS 공식 채널',
    channelUrl: 'https://www.youtube.com/@THE_FINALS_OFFICIAL',
    
    current: {
      subscribers: 2899,
      totalViews: 2400,
      watchHours: 22,
      videoCount: 6
    },
    
    previous: {
      subscribers: 2902,
      totalViews: 9555,
      watchHours: 37
    },
    
    history: [
      { week: '3주 전', views: 4371, watchHours: 32, subscribers: 2903 },
      { week: '2주 전', views: 4154, watchHours: 36, subscribers: 2903 },
      { week: '지난 주', views: 9555, watchHours: 37, subscribers: 2902 },
      { week: '이번 주', views: 2400, watchHours: 22, subscribers: 2899 }
    ],
    
    recentVideos: [
      {
        date: '2026-01-23',
        title: '나마타마가 뽑은 2025 TFNL 명장면 TOP5 | 더 파이널스',
        type: 'video',
        views: 1368,
        likes: 15,
        comments: 4,
        url: 'https://youtu.be/RVnTjQuWy9w?si=3WeUzzM3eAcgeL2r'
      },
      {
        date: '2026-03-07',
        title: '패치노트 9.12.0 | 더 파이널스 시즌9',
        type: 'video',
        views: 2078,
        likes: 9,
        comments: 2,
        url: 'https://youtube.com/shorts/77FWChcTFCI?si=an-upusMbYq2-f7C'
      },
      {
        date: '2026-02-27',
        title: '손수 주워온 두쫀쿠🍪하이라이트 이벤트 | 더 파이널스',
        type: 'shorts',
        views: 4835,
        likes: 50,
        comments: 5,
        url: 'https://youtube.com/shorts/lyPPm8g-TTM?si=mbVFnAqzejaKOhFS'
      }
    ]
  }
};

// 전역으로 노출
window.WEEKLY_DATA = WEEKLY_DATA;

console.log('✅ data.js 로드 완료');
console.log('📅 보고 기간:', WEEKLY_DATA.reportPeriod.week);
