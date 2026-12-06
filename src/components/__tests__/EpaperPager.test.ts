import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import EpaperPager from '../EpaperPager.vue'

describe('EpaperPager.vue', () => {
  it('navigates via buttons and keyboard arrows with accessible page state', async () => {
    const wrapper = mount(EpaperPager, {
      props: {
        total: 3,
        modelValue: 0,
        regionLabel: 'Featured projects',
        itemLabels: ['First', 'Second', 'Third'],
      },
    })

    const pageButtons = wrapper.findAll('button[aria-label^="Page "]')
    expect(pageButtons).toHaveLength(3)
    expect(pageButtons[0].attributes('aria-current')).toBe('page')
    expect(pageButtons[1].attributes('aria-current')).toBeUndefined()

    await pageButtons[2].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2])

    await wrapper.find('[aria-label="Next item"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([1])

    await wrapper.find('[aria-label="Previous item"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[2]).toEqual([2])

    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[3]).toEqual([1])

    await wrapper.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')?.[4]).toEqual([2])
  })
})
