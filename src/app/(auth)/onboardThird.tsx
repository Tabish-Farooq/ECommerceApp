import { useRouter } from 'expo-router';
import React from 'react';

// Images (SVG ko component ki tarah import karne ke liye transformer setup hona chahiye)
import OnboardingScreen from '@/src/components/Organism/OnboardingScreen';
import CountIcon from '../../../assets/images/countThird.svg';
import Loading from '../../../assets/images/loadingThird.svg';
import OnboardImg from '../../../assets/images/onboardThird.svg';
import Prev from '../../../assets/images/Prev.svg';
import Skip from '../../../assets/images/Skip.svg';

const Auth: React.FC = () => {
    const router = useRouter();
  const subHeading =
    'Sit back and relax while we deliver your order quickly and safely, right to your doorstep.';

  return (
    <OnboardingScreen
      heading="Get Your Order"
      subHeading={subHeading}
      OnboardImage={OnboardImg}
      CountIcon={CountIcon}
      SkipIcon={Skip}
      LoadingIcon={Loading}
      Prev={Prev}
      
      onSkip={() => router.push('/(auth)/signIn')}
    //   // 👇 Next → onboardSecond par jaayega
      onNext={() => router.push('/(auth)/onboardThird')}
    onPrev={() => router.push('/(auth)/onboardSecond')} 
    />
  );
};

export default Auth;
