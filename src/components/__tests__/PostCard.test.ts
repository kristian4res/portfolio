import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PostCard from '../PostCard.vue'

describe('PostCard.vue', () => {
  it('renders title, slot content, and hardened external link', () => {
    const wrapper = mount(PostCard, {
      props: {
        postTitle: 'Hello, world! This is a post card',
        buttonLink: 'https://example.com/project',
      },
      slots: {
        default: 'This is a test slot content',
      },
    })

    expect(wrapper.find('h3').text()).toBe('Hello, world! This is a post card')
    expect(wrapper.text()).toContain('This is a test slot content')

    const link = wrapper.find('a')
    expect(link.attributes('href')).toBe('https://example.com/project')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
    expect(link.text()).toContain('Find out more')
  })

  it('neutralizes unsafe URL schemes', () => {
    const wrapper = mount(PostCard, {
      props: {
        postTitle: 'Unsafe test',
        buttonLink: 'javascript:alert(1)',
      },
    })

    expect(wrapper.find('a').attributes('href')).toBe('#')
  })
})
