import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ProfileCard from '../ProfileCard.vue'

describe('ProfileCard.vue', () => {
  it('renders the profile title as h1 and displays slot content', () => {
    const wrapper = mount(ProfileCard, {
      props: {
        title: 'Kristian Torres',
      },
      slots: {
        default: 'A software engineer that strives to do his best! :)',
      },
    })

    expect(wrapper.find('h1').text()).toBe('Kristian Torres')
    expect(wrapper.text()).toContain('A software engineer that strives to do his best! :)')
  })
})
