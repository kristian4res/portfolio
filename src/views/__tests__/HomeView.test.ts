import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeView from '../HomeView.vue'

describe('HomeView.vue', () => {
  it('renders featured projects pager and contact links securely', async () => {
    const wrapper = mount(HomeView)

    const headings = wrapper.findAll('h2').map((h) => h.text())
    expect(headings).toEqual(['Featured', 'Contact'])

    expect(wrapper.text()).toContain("Some projects I've worked on throughout my journey")

    const visibleSlides = () =>
      wrapper.findAll('#featured [data-pager-slide]:not([aria-hidden="true"])')

    expect(visibleSlides()).toHaveLength(1)
    expect(visibleSlides()[0].text()).toContain('Solstice ☀️')
    expect(visibleSlides()[0].find('img').exists()).toBe(true)

    await wrapper.find('[aria-label="Next item"]').trigger('click')
    expect(visibleSlides()).toHaveLength(1)
    expect(visibleSlides()[0].text()).toContain('Tickethund 🐶')
    expect(visibleSlides()[0].find('img').exists()).toBe(true)

    const contactLinks = wrapper.find('#contact').findAll('a')
    expect(contactLinks.map((a) => a.text())).toEqual(['LinkedIn', 'GitHub', 'Blog'])
    for (const link of contactLinks) {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toBe('noopener noreferrer')
    }
  })
})
