import { useRouter } from 'expo-router';
import React from 'react';

// Components
import OnboardingScreen from '@/src/components/Organism/OnboardingScreen';

// Assets
import Loading from '../../../assets/images/circle.svg';
import CountIcon from '../../../assets/images/count.svg';
import NextBtn from '../../../assets/images/nextBtn.svg';
import OnboardImg from '../../../assets/images/onboardOne.svg';
import Skip from '../../../assets/images/Skip.svg';

const OnboardingOne: React.FC = () => {
  const router = useRouter();

  const subHeading =
    'Choose from a wide range of products, with endless options to explore, making your shopping easier and more enjoyable.';

  return (
    <OnboardingScreen
      heading="Choose Products"
      subHeading={subHeading}
      OnboardImage={OnboardImg}
      CountIcon={CountIcon}
      SkipIcon={Skip}
      LoadingIcon={Loading}
      NextBtn={NextBtn}
      onSkip={() => router.push('/(auth)/signIn')}
      // 👇 Next → onboardSecond par jaayega
      onNext={() => router.push('/(auth)/onboardSecond')}
    />
  );
};

export default OnboardingOne;
