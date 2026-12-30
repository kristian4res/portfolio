import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeView from '../HomeView.vue'

describe('HomeView.vue', () => {
  it('renders featured master-detail list and footer links securely', async () => {
    const wrapper = mount(HomeView)

    expect(wrapper.findAll('h2').map((h) => h.text())).toEqual(['Featured'])
    expect(wrapper.text()).toContain("Some projects I've worked on throughout my journey")
    expect(wrapper.findAll('img')).toHaveLength(0)

    const desktopButtons = wrapper
      .find('[role="group"][aria-label="Featured projects"]')
      .findAll('button')
    expect(desktopButtons).toHaveLength(8)
    expect(desktopButtons[0].attributes('aria-current')).toBe('true')
    expect(desktopButtons[1].attributes('aria-current')).toBeUndefined()

    const visibleSlides = () => wrapper.findAll('[data-detail-slide]:not([aria-hidden="true"])')
    expect(visibleSlides()).toHaveLength(1)
    expect(visibleSlides()[0].text()).toContain('Solstice')

    await desktopButtons[1].trigger('click')
    expect(desktopButtons[1].attributes('aria-current')).toBe('true')
    expect(visibleSlides()[0].text()).toContain('Tickethund')

    await wrapper.find('[role="group"][aria-label="Featured projects"]').trigger('keydown', {
      key: 'ArrowDown',
    })
    expect(visibleSlides()[0].text()).toContain('A big milestone to cap of 2024')

    await wrapper.find('[role="group"][aria-label="Featured projects"]').trigger('keydown', {
      key: 'ArrowUp',
    })
    expect(visibleSlides()[0].text()).toContain('Tickethund')

    const footerLinks = wrapper.find('footer').findAll('a')
    expect(footerLinks.map((a) => a.text())).toEqual(['LinkedIn', 'GitHub', 'Blog', 'RSS'])
    for (const link of footerLinks.slice(0, 3)) {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toBe('noopener noreferrer')
    }
    expect(footerLinks[3].attributes('href')).toContain('rss.xml')
  })

  it('toggles mobile accordion rows accessibly', async () => {
    const wrapper = mount(HomeView)

    const firstMobileBtn = wrapper.find('button[aria-controls="mobile-item-1"]')
    const secondMobileBtn = wrapper.find('button[aria-controls="mobile-item-2"]')

    expect(firstMobileBtn.attributes('aria-expanded')).toBe('true')
    expect(secondMobileBtn.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#mobile-item-1').exists()).toBe(true)
    expect(wrapper.find('#mobile-item-2').exists()).toBe(false)

    await firstMobileBtn.trigger('click')
    expect(firstMobileBtn.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#mobile-item-1').exists()).toBe(false)

    await secondMobileBtn.trigger('click')
    expect(secondMobileBtn.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('#mobile-item-2').text()).toContain('Scalable ticket marketplace')
  })
})
