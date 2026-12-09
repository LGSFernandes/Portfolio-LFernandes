import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

/** Falha o teste se houver erro no console, exceção ou requisição quebrada. */
function watchErrors(page: Page) {
  const problems: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`requestfailed: ${r.url()}`));
  return problems;
}

test('carrega sem erros e com o título esperado', async ({ page }) => {
  const problems = watchErrors(page);
  await page.goto('/');
  await expect(page).toHaveTitle(/Luckas Fernandes/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Luckas Fernandes');
  await page.waitForLoadState('networkidle');
  expect(problems).toEqual([]);
});

for (const width of [320, 360, 390, 430, 768, 1280, 1920, 2560]) {
  test(`sem rolagem horizontal em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('filtros de projetos funcionam', async ({ page }) => {
  await page.goto('/#projetos');
  const section = page.locator('#projetos');
  await section.getByRole('button', { name: /^Back-End/ }).click();
  await expect(section.getByRole('heading', { name: 'ExQuest' })).toHaveCount(0);
  await expect(section.getByRole('heading', { name: 'ModusWeb' })).toBeVisible();
  await section.getByRole('button', { name: /^Todos/ }).click();
  await expect(section.getByRole('heading', { name: 'ExQuest' })).toBeVisible();
});

test('modal abre, prende o foco, fecha com Esc e devolve o foco', async ({ page }) => {
  await page.goto('/#projetos');
  const opener = page.getByRole('button', { name: 'ExQuest' });
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'ExQuest' });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    // <dialog> nativo deixa o foco sair para a interface do navegador (body), nunca para a página atrás
    expect(
      await page.evaluate(
        () =>
          document.activeElement === document.body || !!document.activeElement?.closest('dialog'),
      ),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('menu móvel abre e fecha com o teclado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('link "pular para o conteúdo" é o primeiro foco e funciona', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: /pular para o conteúdo/i });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#conteudo$/);
});

test('item de navegação ativo acompanha a rolagem', async ({ page }) => {
  await page.goto('/');
  await page.locator('#habilidades').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById('habilidades')?.scrollIntoView());
  await expect(
    page.getByRole('navigation', { name: 'Navegação principal' }).locator('a[href="#habilidades"]'),
  ).toHaveAttribute('aria-current', 'location');
});

test('copiar e-mail mostra retorno', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#contato');
  await page.getByRole('button', { name: 'Copiar e-mail' }).click();
  await expect(page.getByRole('button', { name: 'E-mail copiado' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/@/);
});

test('formulário valida campos vazios', async ({ page }) => {
  await page.goto('/#contato');
  await page.getByRole('button', { name: 'Preparar e-mail' }).click();
  await expect(page.getByLabel('Seu nome')).toBeFocused();
  await expect(page.getByText(/pelo menos 2 letras/)).toBeVisible();
});

test('modal não gera rolagem horizontal no celular', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/#projetos');
  await page.getByRole('button', { name: 'ExQuest' }).click();
  const dialog = page.getByRole('dialog', { name: 'ExQuest' });
  await expect(dialog).toBeVisible();
  const over = await dialog.evaluate((d) => d.scrollWidth - d.clientWidth);
  expect(over).toBeLessThanOrEqual(0);
});

test('acessibilidade: sem violações WCAG A/AA detectáveis (axe)', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  // Revela todo o conteúdo animado antes de medir contraste
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
  ).toEqual([]);
});

test('respeita prefers-reduced-motion', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  const durations = await page.evaluate(() =>
    [...document.querySelectorAll('.float-y, .node-pulse, .bg-blob')].map(
      (el) => getComputedStyle(el).animationName,
    ),
  );
  expect(durations.every((name) => name === 'none')).toBe(true);
  await context.close();
});

test('CSP do vercel.json não bloqueia o site', async ({ page }) => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const csp = config.headers[0].headers.find(
    (h: { key: string }) => h.key === 'Content-Security-Policy',
  ).value as string;
  const problems = watchErrors(page);
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': csp },
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'ExQuest' }).click();
  await expect(page.getByRole('dialog', { name: 'ExQuest' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(problems.filter((p) => /Content Security Policy|CSP/i.test(p))).toEqual([]);
  expect(problems).toEqual([]);
});
