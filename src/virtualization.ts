/**
 * Represents the current state of the list virtualization.
 */
export interface VirtualizationState {
  /**
   * Index of the first item to render.
   */
  startIndex: number;
  /**
   * Index of the last item to render (exclusive).
   */
  endIndex: number;
  /**
   * Total estimated height of the scrollable content.
   */
  totalHeight: number;
  /**
   * Vertical offset for the rendered items container.
   */
  offsetY: number;
}

/**
 * Calculates the virtualization window for a scrollable list.
 * @param itemCount - Total number of items in the list.
 * @param itemHeight - Fixed height of a single item in pixels.
 * @param containerHeight - Height of the visible scroll container in pixels.
 * @param scrollTop - Current scroll top position of the container.
 * @param [overscan=5] - Number of extra items to render outside the visible area.
 * @returns The calculated virtualization state.
 */
export function calculateVirtualization(
  itemCount: number,
  itemHeight: number,
  containerHeight: number,
  scrollTop: number,
  overscan = 5,
): VirtualizationState {
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  const endIndex = Math.min(itemCount, startIndex + visibleCount + 2 * overscan);

  return {
    startIndex,
    endIndex,
    totalHeight: itemCount * itemHeight,
    offsetY: startIndex * itemHeight,
  };
}
