import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { AppButton } from '../../../shared/components/AppButton';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';

type Panel = {
  artCaption: string;
  headline: string;
  body: string;
};

const PANELS: Panel[] = [
  {
    artCaption: 'KEY ART — camera roll of unsorted photos',
    headline: 'Your landlord has a report.\nYou have a camera roll.',
    body: 'When a deposit is disputed, the decision is made on documents alone. Nobody visits the property.',
  },
  {
    artCaption: 'KEY ART — guided room walk, shot checklist ticking off',
    headline: 'A guided walk, room by room.',
    body: 'The app tells you what to photograph and counts down what is left, so nothing gets missed.',
  },
  {
    artCaption: 'KEY ART — side-by-side pack, move-in left, move-out right',
    headline: 'One document, when it matters.',
    body: 'Twelve months later the app rebuilds the same walk and puts both sets side by side, dated.',
  },
];

const LAST_INDEX = PANELS.length - 1;

export default function IntroScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [pageWidth, setPageWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => setPageWidth(e.nativeEvent.layout.width);

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!pageWidth) return;
    setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / pageWidth));
  };

  const goToSignup = () => router.push('/signup');
  const goToLogin = () => router.push('/login');

  const next = () => {
    const nextIndex = Math.min(activeIndex + 1, LAST_INDEX);
    scrollRef.current?.scrollTo({ x: nextIndex * pageWidth, animated: true });
    setActiveIndex(nextIndex);
  };

  const isLastPanel = activeIndex === LAST_INDEX;

  return (
    <AppScreen
      footer={
        isLastPanel ? (
          <>
            <AppButton label="Get started" onPress={goToSignup} />
            <AppButton
              variant="secondary"
              label="I already have an account"
              onPress={goToLogin}
              style={styles.secondaryFooterButton}
            />
          </>
        ) : (
          <>
            <AppButton label="Next" onPress={next} />
            <AppButton
              variant="secondary"
              label="Skip"
              onPress={goToSignup}
              style={styles.secondaryFooterButton}
            />
          </>
        )
      }
    >
      <AppText preset="label_caps" color="text_hint" style={styles.appName}>
        RentGuide
      </AppText>

      <View onLayout={onLayout}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
        >
          {PANELS.map((panel, index) => (
            <View key={index} style={{ width: pageWidth }}>
              <View style={styles.art}>
                <AppText preset="caption_regular" color="text_hint" style={styles.artCaption}>
                  {panel.artCaption}
                </AppText>
              </View>

              <AppText preset="title_bold" style={styles.headline}>
                {panel.headline}
              </AppText>

              <AppText preset="body_regular" color="text_secondary">
                {panel.body}
              </AppText>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.dots}>
        {PANELS.map((_, index) => (
          <View key={index} style={[styles.dot, index === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  appName: { textAlign: 'center', marginBottom: spacing.xl },
  art: {
    aspectRatio: 16 / 9,
    backgroundColor: colors.placeholder_block,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  artCaption: { textAlign: 'center' },
  headline: { marginBottom: spacing.sm },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xl,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.divider,
  },
  dotActive: {
    width: 14,
    backgroundColor: colors.action,
  },
  secondaryFooterButton: { marginTop: spacing.sm },
});
