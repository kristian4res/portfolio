import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ContentParagraph from '../ContentParagraph.vue'

describe('ContentParagraph.vue', () => {
  it('renders slot text inside a paragraph', () => {
    const wrapper = mount(ContentParagraph, {
      slots: {
        default: 'Hello, world! This is a test.',
      },
    })
    const p = wrapper.find('p')
    expect(p.exists()).toBe(true)
    expect(p.text()).toBe('Hello, world! This is a test.')
  })
})
