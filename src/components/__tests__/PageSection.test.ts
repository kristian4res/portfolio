import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PageSection from '../PageSection.vue'

describe('PageSection.vue', () => {
  it('renders semantic section with h2 heading, optional id, and slot content', () => {
    const wrapper = mount(PageSection, {
      props: {
        heading: 'Hello, world!',
        sectionId: 'hello',
      },
      slots: {
        default: 'This is a test slot content',
      },
    })

    const section = wrapper.find('section')
    expect(section.exists()).toBe(true)
    expect(section.attributes('id')).toBe('hello')
    expect(wrapper.find('h2').text()).toBe('Hello, world!')
    expect(wrapper.text()).toContain('This is a test slot content')
  })
})
