import { render } from '@testing-library/react'
import Seo from './Seo'

describe('Seo', () => {
  it('sets the title, description and social tags', () => {
    render(<Seo title="About | Test" description="Hello world" />)

    expect(document.title).toBe('About | Test')
    expect(document.head.querySelector('meta[name="description"]').content).toBe('Hello world')
    expect(document.head.querySelector('meta[property="og:title"]').content).toBe('About | Test')
    expect(document.head.querySelector('link[rel="canonical"]').href).toContain('/')
  })

  it('adds noindex only while mounted', () => {
    const { unmount } = render(<Seo title="Private" noindex />)
    expect(document.head.querySelector('meta[name="robots"]').content).toBe('noindex, nofollow')

    unmount()
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull()
  })
})