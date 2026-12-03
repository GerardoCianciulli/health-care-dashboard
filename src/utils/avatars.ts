// Local copies of the API's profile pictures (fedskillstest.ct.digital/<n>.png),
// matched to the design's exported assets.
import layer1 from '../../assets/Layer 1.png'
import layer1x2 from '../../assets/Layer 1@2x.png'
import layer21 from '../../assets/Layer 2-1.png'
import layer21x2 from '../../assets/Layer 2-1@2x.png'
import layer2Large from '../../assets/Layer 2.png'
import layer2Largex2 from '../../assets/Layer 2@2x.png'
import layer3 from '../../assets/Layer 3.png'
import layer3x2 from '../../assets/Layer 3@2x.png'
import layer4 from '../../assets/Layer 4.png'
import layer4x2 from '../../assets/Layer 4@2x.png'
import layer5 from '../../assets/Layer 5.png'
import layer5x2 from '../../assets/Layer 5@2x.png'
import layer6 from '../../assets/Layer 6.png'
import layer6x2 from '../../assets/Layer 6@2x.png'
import layer7 from '../../assets/Layer 7.png'
import layer7x2 from '../../assets/Layer 7@2x.png'
import layer8 from '../../assets/Layer 8.png'
import layer8x2 from '../../assets/Layer 8@2x.png'
import layer9 from '../../assets/Layer 9.png'
import layer9x2 from '../../assets/Layer 9@2x.png'
import layer10 from '../../assets/Layer 10.png'
import layer10x2 from '../../assets/Layer 10@2x.png'
import layer12 from '../../assets/Layer 12.png'
import layer12x2 from '../../assets/Layer 12@2x.png'
import pexels from '../../assets/pexels-photo-1222271.png'
import pexelsx2 from '../../assets/pexels-photo-1222271@2x.png'

export interface Avatar {
  src: string
  srcSet?: string
}

type AvatarSet = { small: [string, string]; large?: [string, string] }

const LOCAL_AVATARS: Record<string, AvatarSet> = {
  '1': { small: [layer8, layer8x2] },
  '2': { small: [layer1, layer1x2] },
  '3': { small: [layer3, layer3x2] },
  '4': { small: [layer21, layer21x2], large: [layer2Large, layer2Largex2] },
  '5': { small: [layer6, layer6x2] },
  '6': { small: [layer12, layer12x2] },
  '7': { small: [layer10, layer10x2] },
  '8': { small: [layer9, layer9x2] },
  '9': { small: [layer4, layer4x2] },
  '10': { small: [layer5, layer5x2] },
  '11': { small: [layer7, layer7x2] },
  '12': { small: [pexels, pexelsx2] },
}

/** Picks the bundled image for an API profile picture, falling back to the API URL. */
export function getAvatar(profilePicture: string, size: 'small' | 'large' = 'small'): Avatar {
  const id = profilePicture.match(/\/(\d+)\.png$/)?.[1]
  const set = id ? LOCAL_AVATARS[id] : undefined
  if (!set) return { src: profilePicture }

  if (size === 'large') {
    if (set.large) return { src: set.large[1], srcSet: `${set.large[0]} 1x, ${set.large[1]} 2x` }
    return { src: set.small[1] }
  }
  return { src: set.small[0], srcSet: `${set.small[0]} 1x, ${set.small[1]} 2x` }
}
