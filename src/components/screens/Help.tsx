import React, { useContext } from 'react'
import MultilineText from '@/components/special/MultilineText'
import { SCREEN_HELP } from '@/constants/ActionTypes'
import { appVersion, githubUrl, tutorialImageUrl } from '@/constants/devSettings'
import { I18nContext } from '@/i18n/I18nContext'
import cl from '@/utils/clarr'
import Window from './Window'
import styles from './Window.module.scss'

const Help = () => {
  const _ = useContext(I18nContext)

  return (
    <Window screenActionType={SCREEN_HELP}>
      <small className={cl(styles.version, 'select-all')}>v{appVersion}</small>
      <p className={cl(styles.description, 'select-text')}>
        {_.i18n('DESC')}
      </p>
      <p className="help-text select-text">
        <a href={tutorialImageUrl} target="_blank" rel="noopener noreferrer">
          {_.i18n('an informative tutorial image in English')}
        </a>
        {' · '}
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" dir="ltr">
          SpadeK0057
        </a>
      </p>
      <p className="help-text select-text">
        <strong>
          {_.i18n('Game rules')}
          {_.i18n(': ')}
        </strong>
      </p>
      <div className="help-text select-text">
        {<MultilineText>{_.i18n('GAMERULES')}</MultilineText>}
      </div>
    </Window>
  )
}

export default Help
