import type { ReactNode } from 'react';
import { DangerAlert } from '../../Alert/DangerAlert/DangerAlert';
import { InfoAlert } from '../../Alert/InfoAlert/InfoAlert';
import { CountrySearchCard } from '../CountrySearchCard/CountrySearchCard';
import type { CountriesResultDto } from '../Search.dto';
import styles from './SearchResult.module.css';

export const SearchResult = (props: CountriesResultDto): ReactNode => {
  if (props.error) {
    return <DangerAlert>{props.error}</DangerAlert>;
  }

  if (props.isLoading) {
    return <InfoAlert>Loading...</InfoAlert>;
  }

  if (props.search.length === 0) {
    return (
      <InfoAlert>
        <div>Enter a country and press Enter. For example, Belarus.</div>
      </InfoAlert>
    );
  }

  if (!props.data) {
    return (
      <InfoAlert>
        <div>Nothing found</div>
        <div>Yor searched for: {`"${props.search}"`}</div>
      </InfoAlert>
    );
  }

  return (
    <div className={styles.search_result}>
      {props.data.map((e) => (
        <CountrySearchCard key={e.id} {...e} />
      ))}
    </div>
  );
};
