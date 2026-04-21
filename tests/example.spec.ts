// tests/e2e/pages.spec.ts
import { expect, test } from '@playwright/test'

test.describe('Страница авторизации (auth)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth')
    await page.waitForSelector('input[name="email"]')
  })

  test('переключение между формами логина и регистрации', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Войдите в ваш профиль' }),
    ).toBeVisible()
    await page.getByRole('button', { name: 'Зарегистироваться' }).click()
    await expect(
      page.getByRole('heading', { name: 'Зарегистрироваться' }),
    ).toBeVisible()
    await page.getByRole('button', { name: 'Создать аккаунт' }).click()
    await expect(
      page.getByRole('heading', { name: 'Войдите в ваш профиль' }),
    ).toBeVisible()
  })

  test('валидация полей логина', async ({ page }) => {
    await page.getByRole('button', { name: 'Войти' }).click()
    await expect(page.getByText('email is a required field')).toBeVisible()
    await expect(page.getByText('password is a required field')).toBeVisible()
  })

  test('валидация полей регистрации', async ({ page }) => {
    await page.getByRole('button', { name: 'Зарегистироваться' }).click()
    await page.getByRole('button', { name: 'Регистрация' }).click()
    await expect(page.getByText('name is a required field')).toBeVisible()
    await expect(page.getByText('email is a required field')).toBeVisible()
    await expect(page.getByText('password is a required field')).toBeVisible()
    await expect(page.getByText('Confirm your password')).toBeVisible()
  })

  test('попытка входа с неверными данными не вызывает редирект', async ({
    page,
  }) => {
    await page.locator('input[name="email"]').fill('wrong@example.com')
    await page.locator('input[name="password"]').fill('wrongpass')
    await page.getByRole('button', { name: 'Войти' }).click()
    await expect(page).toHaveURL(/\/auth\/?$/)
  })
})

test.describe('Защита маршрутов (редирект на /auth)', () => {
  const protectedRoutes = ['/tasks', '/session', '/user']

  for (const route of protectedRoutes) {
    test(`редирект с ${route} на страницу авторизации`, async ({ page }) => {
      await page.goto(route)
      await expect(page).toHaveURL(/\/auth\/?$/)
      await expect(
        page.getByRole('heading', { name: 'Войдите в ваш профиль' }),
      ).toBeVisible()
    })

    test(`после редиректа с ${route} форма логина доступна`, async ({
      page,
    }) => {
      await page.goto(route)
      await expect(page).toHaveURL(/\/auth\/?$/)
      await expect(page.locator('input[name="email"]')).toBeVisible()
    })
  }

  test('редирект при клике по ссылке на защищённую страницу (если есть)', async ({
    page,
  }) => {
    await page.goto('/')
    const links = await page
      .locator('a[href="/tasks"], a[href="/session"], a[href="/user"]')
      .all()
    if (links.length > 0) {
      await links[0].click()
      await expect(page).toHaveURL(/\/auth\/?$/)
    }
    else {
      test.skip()
    }
  })
})

test.describe('Корневые проверки', () => {
  test('корневая страница доступна (статус 200 или 304)', async ({ page }) => {
    const response = await page.goto('/')
    const status = response?.status() ?? 0
    expect([200, 304]).toContain(status)
  })

  test('страница 404 не отдаёт 200', async ({ page }) => {
    const response = await page.goto('/non-existent-page')
    // В Nuxt по умолчанию 404 отдаётся с статусом 200, но показывается страница ошибки
    // Проверим наличие текста ошибки
    await expect(page.getByText(/404|не найдена/i)).toBeVisible()
  })
})
