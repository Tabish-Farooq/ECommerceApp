import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type OnboardingScreenProps = {
  heading: string;
  subHeading?: string;
  OnboardImage?: React.FC<any>;
  CountIcon?: React.FC<any>;
  SkipIcon?: React.FC<any>;
  LoadingIcon?: React.FC<any>;
  NextBtn?: React.FC<any>;
  Prev?: React.FC<any>;
  onSkip?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
};

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  heading,
  subHeading,
  OnboardImage,
  CountIcon,
  SkipIcon,
  LoadingIcon,
  NextBtn,
  Prev,
  onSkip,
  onNext,
  onPrev
}) => {
  return (
    <View style={styles.parentContainer}>
      <View style={styles.childContainer}>
        {/* Header */}
        <View style={styles.headerIcon}>
          {CountIcon && <CountIcon width={30} height={30} />}
          {SkipIcon && (
            <TouchableOpacity activeOpacity={0.3} onPress={onSkip} >
              <SkipIcon width={50} height={40} />
            </TouchableOpacity>
          )}
        </View>

        {/* Body */}
        <View style={styles.onboard}>
          {OnboardImage && <OnboardImage width={300} height={300} />}
          <Text style={styles.mainHeading}>{heading}</Text>
          {subHeading && <Text style={styles.subHeading}>{subHeading}</Text>}
        </View>
      </View>

      {/* ✅ Footer row */}
      <View style={styles.footerRow}>
        {/* Prev bottom-left pe */}
        {Prev && (
          <TouchableOpacity activeOpacity={0.7} style={styles.prevBtnWrapper} onPress={onPrev} >
            <Prev />
          </TouchableOpacity>
        )}

        {/* LoadingIcon center me fix hoga */}
        {LoadingIcon && (
          <View style={styles.loadingWrapper}>
            <LoadingIcon />
          </View>
        )}

        {/* NextBtn bottom-right pe */}
        {NextBtn && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onNext}
            style={styles.nextBtnWrapper}
          >
            <NextBtn />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: 'white',
    flex: 1,
  },
  childContainer: {
    marginTop: 50,
    flex: 1,
  },
  headerIcon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 25,
  },
  onboard: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 110,
  },
  mainHeading: {
    fontFamily: 'MontserratExtraBold',
    fontSize: 24,
    fontWeight: '900',
  },
  subHeading: {
    fontFamily: 'MontserratSemiBold',
    fontWeight: '600',
    color: '#A8A8A9',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 24,
    marginHorizontal: 5,
  },

  // ✅ Footer styles
  footerRow: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    height: 50,
    justifyContent: 'center',
  },

  loadingWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center', // horizontally center
  },

  prevBtnWrapper: {
    position: 'absolute',
    left: 20, // bottom-left offset
    width:60,
  },

  nextBtnWrapper: {
    position: 'absolute',
    right: 20, // bottom-right offset
  },
});

export default OnboardingScreen;
