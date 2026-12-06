import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProfileNavHeader from '../ProfileNavHeader.vue'

describe('ProfileNavHeader.vue', () => {
  it('renders profile heading and intro copy', () => {
    const wrapper = mount(ProfileNavHeader)

    expect(wrapper.find('h1').text()).toBe('Kristian Torres')
    expect(wrapper.text()).toContain('Software engineer. Problem solver. Always learning.')
    expect(wrapper.find('img').attributes('alt')).toBe('Profile picture of Kristian Torres')
  })
})
