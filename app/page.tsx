import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ChapterCover from '@/components/ChapterCover';
import Overview from '@/components/Overview';
import Location from '@/components/Location';
import MasterPlan from '@/components/MasterPlan';
import Landmark from '@/components/Landmark';
import LifeService from '@/components/LifeService';
import Club from '@/components/Club';
import Units from '@/components/Units';
import Interior from '@/components/Interior';
import Interest from '@/components/Interest';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import RevealObserver from '@/components/RevealObserver';
import ClickTracker from '@/components/ClickTracker';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ChapterCover
          no="01"
          en={['Champions', 'City']}
          kicker="세상 모든 도시 위에"
          title="CHAMPIONS CITY"
          desc={
            <>
              그 어떤 도시와도 비교할 수 없는,
              <br />
              광주의 새 자부심이 될 미래복합도시가 광주 최중심에 찾아옵니다
            </>
          }
          image="/img/hero-day.webp"
          alt="챔피언스시티 복합개발 전경 조감 CG"
          credit="The Hyundai Gwangju designed by © Herzog & de Meuron · ※ 상기 이미지는 CG로 실제와 다를 수 있습니다."
          bg="bg-vermilion"
          tone="text-vermilion-tone"
        />
        <Overview />
        <Location />
        <MasterPlan />
        <ChapterCover
          no="02"
          en={['Landmark', 'Plan']}
          kicker="광주의 거대한 자부심을 설계하는"
          title="LANDMARK PLAN"
          desc={
            <>
              3,216세대 대단지 스케일에 대규모 조경 공간과
              <br />
              평면 특화로 랜드마크를 완성합니다
            </>
          }
          image="/img/garden-aerial.webp"
          alt="챔피언스시티 1차 단지 조경 조감 CG"
          bg="bg-forest"
          tone="text-forest-tone"
          reverse
        />
        <Landmark />
        <ChapterCover
          no="03"
          en={['Life', 'Service']}
          kicker="지금껏 경험하지 못한"
          title="LIFE SERVICE"
          desc={
            <>
              다이닝부터 시스템, 교육, 메디컬, 커뮤니티까지
              <br />
              삶의 품격을 높이는 일상이 펼쳐집니다
            </>
          }
          image="/img/mudeung-aerial.webp"
          alt="무등산을 배경으로 한 챔피언스시티 1차 조감 CG"
          bg="bg-umber"
          tone="text-umber-tone"
        />
        <LifeService />
        <ChapterCover
          no="04"
          en={['Community', '& System']}
          kicker="신경건축학을 바탕으로 설계된"
          title="COMMUNITY & SYSTEM"
          desc={
            <>
              사람과 공간의 관계를 고려한 리조트형 커뮤니티와
              <br />
              스마트 리빙으로 차원이 다른 주거 경험을 선사합니다
            </>
          }
          image="/img/pool.webp"
          alt="챔피언스시티 1차 실내수영장 이미지컷"
          bg="bg-sand"
          tone="text-sand-tone"
          reverse
        />
        <Club />
        <ChapterCover
          no="05"
          en={['Unit', 'Design']}
          kicker="주거의 품격을 높이는"
          title="UNIT DESIGN"
          desc={
            <>
              세련된 인테리어와 편리한 동선 설계로
              <br />
              어디서든 편안하고 품위 있게 머뭅니다
            </>
          }
          image="/img/unit-hero.webp"
          alt="챔피언스시티 1차 세대 내부 이미지컷"
          bg="bg-slate"
          tone="text-slate-tone"
        />
        <Units />
        <Interior />
        <Interest />
      </main>
      <Footer />
      <MobileBar />
      <RevealObserver />
      <ClickTracker />
    </>
  );
}
