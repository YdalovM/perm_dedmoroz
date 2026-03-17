import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageLayout } from '@/components/layout'

describe('PageLayout', () => {
  it('should render children correctly', () => {
    render(
      <PageLayout>
        <div>Test Content</div>
      </PageLayout>
    )

    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('should have proper structure', () => {
    const { container } = render(
      <PageLayout>
        <div>Content</div>
      </PageLayout>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})
