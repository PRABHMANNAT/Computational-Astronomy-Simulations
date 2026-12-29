import { render } from '@testing-library/react';
import { RootDocument } from '../RootDocument';

const token = '0123456789abcdef0123456789abcdef';
const beacon = 'script[src="https://static.cloudflareinsights.com/beacon.min.js"]';

afterEach(() => {
  jest.restoreAllMocks();
  document.querySelectorAll(beacon).forEach((script) => script.remove());
});

function renderDocument(hostname: string, publicToken: string) {
  jest.replaceProperty(process, 'env', {
    ...process.env,
    CLOUDFLARE_WEB_ANALYTICS_HOSTNAME: hostname,
    CLOUDFLARE_WEB_ANALYTICS_TOKEN: publicToken,
  });
  return render(
    <RootDocument lang="en">
      <main>Cosmic Atlas</main>
    </RootDocument>,
    { container: document },
  );
}

it.each([
  ['', ''],
  ['localhost', ''],
  ['localhost', 'invalid'],
  ['', token],
  ['localhost.example.com', token],
  ['example.com', token],
])('omits analytics for hostname "%s" and token "%s"', (host, value) => {
  renderDocument(host, value);
  expect(document.querySelector('main')).toHaveTextContent('Cosmic Atlas');
  expect(document.querySelector(beacon)).toBeNull();
});

it('loads one beacon after hydration on the configured host', () => {
  renderDocument(' LOCALHOST ', token);
  const scripts = document.querySelectorAll(beacon);
  expect(scripts).toHaveLength(1);
  expect(scripts[0]).toHaveAttribute('data-nscript', 'afterInteractive');
  expect(scripts[0]).toHaveAttribute('data-cf-beacon', JSON.stringify({ token }));
});
