import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'
import HomeView from '../views/HomeView.vue'

describe('App.vue', () => {
  beforeEach(() => {
    window.localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders accessible landmarks, single h1 hierarchy, and no top nav jump links', () => {
    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterView: HomeView,
        },
      },
    })

    expect(wrapper.find('a.skip-link').attributes('href')).toBe('#main-content')
    expect(wrapper.find('main#main-content').exists()).toBe(true)

    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.find('h1').text()).toBe('Kristian Torres')
    expect(wrapper.findAll('h2').map((h) => h.text())).toEqual(['Featured'])

    expect(wrapper.find('a[href="#featured"]').exists()).toBe(false)
    expect(wrapper.find('a[href="#contact"]').exists()).toBe(false)
  })

  it('switches cleanly between light and dark modes and persists preference', async () => {
    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterView: { template: '<div />' },
        },
      },
    })

    const themeButtons = wrapper.find('[role="group"][aria-label="Color theme"]').findAll('button')
    expect(themeButtons.map((b) => b.text())).toEqual(['Light', 'Dark'])

    const lightBtn = themeButtons[0]
    const darkBtn = themeButtons[1]

    await darkBtn.trigger('click')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(darkBtn.attributes('aria-pressed')).toBe('true')
    expect(lightBtn.attributes('aria-pressed')).toBe('false')
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark')

    await lightBtn.trigger('click')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(lightBtn.attributes('aria-pressed')).toBe('true')
    expect(darkBtn.attributes('aria-pressed')).toBe('false')
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light')
  })

  it('keeps working if localStorage is unavailable', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })

    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterView: { template: '<div />' },
        },
      },
    })

    const darkBtn = wrapper.find('[role="group"][aria-label="Color theme"]').findAll('button')[1]
    await darkBtn.trigger('click')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(darkBtn.attributes('aria-pressed')).toBe('true')
  })
})
