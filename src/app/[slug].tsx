import { Redirect, Stack, useLocalSearchParams } from 'expo-router';

import { AVAILABLE_EXAMPLES } from '@/examples/registry';

export function generateStaticParams() {
  return AVAILABLE_EXAMPLES.map(({ slug }) => ({ slug }));
}

export default function ExampleScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const example = AVAILABLE_EXAMPLES.find((e) => e.slug === slug);

  // Unknown slugs and deep links to the other platform's examples go back to the list.
  if (!example) {
    return <Redirect href="/" />;
  }

  const Screen = example.screen;
  return (
    <>
      <Stack.Screen options={{ title: example.title }} />
      <Screen />
    </>
  );
}
