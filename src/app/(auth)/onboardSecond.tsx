import { useRouter } from 'expo-router';
import React from 'react';


// Images (SVG ko component ki tarah import karne ke liye transformer setup hona chahiye)
import OnboardingScreen from '@/src/components/Organism/OnboardingScreen';
import CountIcon from '../../../assets/images/countSecond.svg';
import Loading from '../../../assets/images/loadingSecond.svg';
import NextBtn from '../../../assets/images/nextBtn.svg';
import OnboardImg from '../../../assets/images/onboardSecond.svg';
import Prev from '../../../assets/images/Prev.svg';
import Skip from '../../../assets/images/Skip.svg';

const Auth: React.FC = () => {
    const router = useRouter();
  const subHeading =
    'Experience secure and hassle-free payments with multiple options, ensuring a smooth checkout every time.';

  return (
    <OnboardingScreen
      heading="Make Payment"
      subHeading={subHeading}
      OnboardImage={OnboardImg}
      CountIcon={CountIcon}
      SkipIcon={Skip}
      LoadingIcon={Loading}
      NextBtn={NextBtn}
      Prev={Prev}
      onSkip={() => router.push('/(auth)/signIn')}
      // 👇 Next → onboardSecond par jaayega
      onNext={() => router.push('/(auth)/onboardThird')}
      onPrev={() => router.push('/(auth)/onboardOne')}  
    />

    

  );
};

export default Auth;
