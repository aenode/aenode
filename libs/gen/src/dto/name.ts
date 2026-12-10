import { ModelNamePrinter } from '../common/name.js';

export class ReadDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'ReadDto';
  }
}

export class CreateDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'CreateDto';
  }
}

export class UpdateDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'UpdateDto';
  }
}

export class QueryDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'QueryDto';
  }
}

export class WhereDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'WhereDto';
  }
}

export class OrderByDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'OrderByDto';
  }
}
export class SelectDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'SelectDto';
  }
}

export class OmitDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'OmitDto';
  }
}

export class IncludeDtoClassNamePrinter extends ModelNamePrinter {
  override get suffix(): string {
    return 'IncludeDto';
  }
}
