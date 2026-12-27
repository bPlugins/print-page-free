import { __, sprintf } from '@wordpress/i18n';

import Button from '../../../../bpl-tools/Components/Button/Button';
import { checkIcon } from '../../../../bpl-tools/Admin/utils/icons';

// Same look as the bpl-tools Welcome "ProAds" card (its styles are reused), with neutral wording:
// the free plugin locks nothing, so the heading names what Pro adds instead of "Unlock Everything!".
import '../../../../bpl-tools/Admin/Welcome/ProAds/style.scss';

const ProFeatures = ( { name, media, proFeatures } ) => {
	const { proThumbnail } = media || {};

	return <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
		<div className='content'>
			<h3>{ sprintf(
				/* translators: %s: Plugin name. */
				__( 'What %s Pro adds', 'print-page' ),
				name
			) }</h3>

			{ proFeatures?.length > 0 && <ul>
				{ proFeatures.map( ( f, i ) => <li key={ i }>
					<span>{ checkIcon }</span>
					{ f }
				</li> ) }
			</ul> }

			<Button href='#pricing'>{ __( 'View Pricing Plan', 'print-page' ) }</Button>
		</div>

		{ proThumbnail && <figure>
			<img src={ proThumbnail } alt={ sprintf(
				/* translators: %s: Plugin name. */
				__( '%s Pro features', 'print-page' ),
				name
			) } />
		</figure> }
	</div>;
};
export default ProFeatures;
