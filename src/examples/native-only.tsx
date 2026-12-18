import { Redirect } from 'expo-router';

// Keep native view imports out of the web route tree, including during static rendering.
export default function NativeOnly() {
  return <Redirect href="/" />;
}
