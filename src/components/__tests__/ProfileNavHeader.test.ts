import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProfileNavHeader from '../ProfileNavHeader.vue'

describe('ProfileNavHeader.vue', () => {
  it('renders profile heading and humble intro copy', () => {
    const wrapper = mount(ProfileNavHeader)

    expect(wrapper.find('h1').text()).toBe('Kristian Torres')
    expect(wrapper.text()).toContain('Software engineer.')
    expect(wrapper.text()).toContain('genuinely enjoy the process.')
    expect(wrapper.text()).not.toContain('Problem solver')
    expect(wrapper.text()).not.toContain('Always learning')
    expect(wrapper.find('img').attributes('alt')).toBe('Profile picture of Kristian Torres')
  })
})
